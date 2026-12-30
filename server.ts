import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';
import { createServer as createViteServer } from 'vite';
import { closePool } from './src/db/index.ts';
import { requireAdmin, requireAuth, type AuthRequest } from './src/middleware/auth.ts';
import {
  claimInitialAdmin,
  countAdmins,
  createInquiry,
  createProject,
  createTeamMember,
  deleteInquiry,
  deleteProject,
  deleteTeamMember,
  getProjectBySlug,
  listInquiries,
  listProjects,
  listServices,
  listTeamMembers,
  seedSampleContent,
  updateInquiryStatus,
  updateProject,
  updateService,
  updateTeamMember,
  upsertUser,
} from './src/db/queries.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isSafeMediaRef = (value: string): boolean => {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (/^[a-z0-9_-]+$/i.test(trimmed)) return true; // built-in media key
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
};

const safeMediaSchema = z
  .string()
  .trim()
  .min(1)
  .max(500)
  .refine(isSafeMediaRef, 'Image must be a built-in media key or HTTPS URL');

const inquirySchema = z.object({
  name: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(7).max(40),
  email: z.string().trim().email().max(160),
  projectType: z.enum([
    'interior',
    'architecture',
    'visualization',
    'construction',
    'furniture',
    'other',
  ]),
  contactMethod: z.enum(['telegram', 'phone', 'email']),
  areaEstimate: z.string().trim().max(60).optional().default(''),
  description: z.string().trim().min(10).max(2000),
  locale: z.enum(['uz', 'ru']).optional().default('uz'),
});

const projectCreateSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(100)
    .regex(/^[a-z0-9-]+$/),
  category: z.enum(['residential', 'commercial', 'architecture']),
  year: z.string().trim().regex(/^\d{4}$/),
  areaSqm: z.number().int().min(10).max(100000),
  isSample: z.boolean().optional().default(true),
  isFeatured: z.boolean().optional().default(false),
  sortOrder: z.number().int().min(0).max(999).optional().default(10),
  coverImage: safeMediaSchema,
  galleryImages: z.array(safeMediaSchema).max(12).optional().default([]),
  titleUz: z.string().trim().min(2).max(140),
  titleRu: z.string().trim().min(2).max(140),
  locationUz: z.string().trim().min(2).max(140),
  locationRu: z.string().trim().min(2).max(140),
  summaryUz: z.string().trim().min(5).max(400),
  summaryRu: z.string().trim().min(5).max(400),
  descriptionUz: z.string().trim().min(10).max(3000),
  descriptionRu: z.string().trim().min(10).max(3000),
  conceptUz: z.string().trim().min(5).max(1000),
  conceptRu: z.string().trim().min(5).max(1000),
  materialsUz: z.array(z.string().trim().min(1).max(120)).max(20).optional().default([]),
  materialsRu: z.array(z.string().trim().min(1).max(120)).max(20).optional().default([]),
});

const projectUpdateSchema = projectCreateSchema.partial();

const teamCreateSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(100)
    .regex(/^[a-z0-9-]+$/),
  initials: z.string().trim().min(1).max(3),
  sortOrder: z.number().int().min(0).max(999).optional().default(10),
  isSample: z.boolean().optional().default(false),
  nameUz: z.string().trim().min(2).max(120),
  nameRu: z.string().trim().min(2).max(120),
  roleUz: z.string().trim().min(2).max(140),
  roleRu: z.string().trim().min(2).max(140),
  specialtyUz: z.string().trim().min(2).max(200),
  specialtyRu: z.string().trim().min(2).max(200),
  bioUz: z.string().trim().min(5).max(1200),
  bioRu: z.string().trim().min(5).max(1200),
  yearsLabel: z.string().trim().min(1).max(40),
});

const teamUpdateSchema = teamCreateSchema.partial();

const serviceUpdateSchema = z.object({
  titleUz: z.string().trim().min(2).max(140).optional(),
  titleRu: z.string().trim().min(2).max(140).optional(),
  shortDescUz: z.string().trim().min(5).max(400).optional(),
  shortDescRu: z.string().trim().min(5).max(400).optional(),
  descriptionUz: z.string().trim().min(10).max(2000).optional(),
  descriptionRu: z.string().trim().min(10).max(2000).optional(),
  deliverablesUz: z.array(z.string().trim().min(1).max(160)).max(15).optional(),
  deliverablesRu: z.array(z.string().trim().min(1).max(160)).max(15).optional(),
});

const inquiryStatusSchema = z.object({
  status: z.enum(['new', 'reviewing', 'contacted', 'archived']),
});

// Simple bounded in-memory rate limiter for public inquiry form
const inquiryRateMap = new Map<string, { count: number; resetAt: number }>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_PER_WINDOW = 10;

function checkInquiryRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = inquiryRateMap.get(ip);
  if (!entry || entry.resetAt <= now) {
    if (inquiryRateMap.size > 5000) {
      for (const [k, v] of inquiryRateMap.entries()) {
        if (v.resetAt <= now) inquiryRateMap.delete(k);
      }
    }
    inquiryRateMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_MAX_PER_WINDOW) {
    return false;
  }
  entry.count += 1;
  return true;
}

function parseId(raw: string | string[] | undefined): number | null {
  const str = Array.isArray(raw) ? raw[0] : raw;
  if (!str) return null;
  const n = Number(str);
  if (!Number.isInteger(n) || n <= 0) return null;
  return n;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '1mb' }));

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // Public content endpoints
  app.get('/api/projects', async (req: Request, res: Response) => {
    try {
      const category = typeof req.query['category'] === 'string' ? req.query['category'] : undefined;
      const rows = await listProjects(category);
      res.json({ projects: rows });
    } catch (error) {
      res.status(500).json({ error: error instanceof Error ? error.message : 'Failed to load projects' });
    }
  });

  app.get('/api/projects/:slug', async (req: Request, res: Response) => {
    try {
      const rawSlug = req.params['slug'];
      const slug = Array.isArray(rawSlug) ? rawSlug[0] : rawSlug;
      if (!slug || !/^[a-z0-9-]+$/i.test(slug)) {
        res.status(400).json({ error: 'Invalid project identifier' });
        return;
      }
      const project = await getProjectBySlug(slug);
      if (!project) {
        res.status(404).json({ error: 'Project not found' });
        return;
      }
      res.json({ project });
    } catch (error) {
      res.status(500).json({ error: error instanceof Error ? error.message : 'Failed to load project' });
    }
  });

  app.get('/api/services', async (_req: Request, res: Response) => {
    try {
      const rows = await listServices();
      res.json({ services: rows });
    } catch (error) {
      res.status(500).json({ error: error instanceof Error ? error.message : 'Failed to load services' });
    }
  });

  app.get('/api/team', async (_req: Request, res: Response) => {
    try {
      const rows = await listTeamMembers();
      res.json({ team: rows });
    } catch (error) {
      res.status(500).json({ error: error instanceof Error ? error.message : 'Failed to load team' });
    }
  });

  app.post('/api/inquiries', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (!checkInquiryRateLimit(clientIp)) {
      res.status(429).json({ error: 'Too many submissions. Please try again later.' });
      return;
    }

    const parsed = inquirySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Validation failed',
        issues: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    try {
      const created = await createInquiry({
        name: parsed.data.name,
        phone: parsed.data.phone,
        email: parsed.data.email,
        projectType: parsed.data.projectType,
        contactMethod: parsed.data.contactMethod,
        areaEstimate: parsed.data.areaEstimate,
        description: parsed.data.description,
        locale: parsed.data.locale,
        status: 'new',
      });
      res.status(201).json({
        inquiry: {
          id: created.id,
          createdAt: created.createdAt,
        },
      });
    } catch (error) {
      res.status(500).json({
        error: error instanceof Error ? error.message : 'Failed to save inquiry',
      });
    }
  });

  // Sitemap XML endpoint for SEO
  app.get('/sitemap.xml', async (req: Request, res: Response) => {
    const baseUrl = (process.env['APP_URL'] || `${req.protocol}://${req.get('host')}`).replace(/\/$/, '');
    try {
      const projectRows = await listProjects();
      const staticPaths = ['/', '/studio', '/projects', '/services', '/process', '/contact'];
      const urls = [
        ...staticPaths.map((p) => `${baseUrl}${p}`),
        ...projectRows.map((p) => `${baseUrl}/projects/${encodeURIComponent(p.slug)}`),
      ];
      const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
        .map((u) => `  <url><loc>${u.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</loc></url>`)
        .join('\n')}\n</urlset>`;
      res.type('application/xml').send(xml);
    } catch {
      res.status(500).type('text/plain').send('Unable to generate sitemap');
    }
  });

  // Auth & Admin CMS endpoints
  app.get('/api/admin/me', requireAuth, async (req: AuthRequest, res: Response) => {
    try {
      const uid = req.user!.uid;
      const email = req.user!.email ?? '';
      const displayName = typeof req.user!.name === 'string' ? req.user!.name : '';
      const user = await upsertUser(uid, email, displayName);
      const adminCount = await countAdmins();
      const envAdminEmail = (process.env['ADMIN_EMAIL'] || '').trim().toLowerCase();
      const canClaim =
        user.role !== 'admin' &&
        ((!envAdminEmail && adminCount === 0) ||
          Boolean(envAdminEmail && email.trim().toLowerCase() === envAdminEmail));

      res.json({
        user: {
          uid: user.uid,
          email: user.email,
          displayName: user.displayName,
          role: user.role,
        },
        canClaim,
      });
    } catch (error) {
      res.status(500).json({ error: error instanceof Error ? error.message : 'Auth check failed' });
    }
  });

  app.post('/api/admin/claim', requireAuth, async (req: AuthRequest, res: Response) => {
    try {
      const uid = req.user!.uid;
      const email = req.user!.email ?? '';
      const displayName = typeof req.user!.name === 'string' ? req.user!.name : '';
      const result = await claimInitialAdmin(uid, email, displayName);
      if (!result.granted) {
        res.status(403).json({ error: 'Admin access is already configured for another account.' });
        return;
      }
      res.json({
        user: {
          uid: result.user.uid,
          email: result.user.email,
          displayName: result.user.displayName,
          role: result.user.role,
        },
      });
    } catch (error) {
      res.status(500).json({ error: error instanceof Error ? error.message : 'Claim failed' });
    }
  });

  app.get('/api/admin/inquiries', requireAuth, requireAdmin, async (_req: AuthRequest, res: Response) => {
    try {
      const rows = await listInquiries();
      res.json({ inquiries: rows });
    } catch (error) {
      res.status(500).json({ error: error instanceof Error ? error.message : 'Failed to load inquiries' });
    }
  });

  app.patch('/api/admin/inquiries/:id', requireAuth, requireAdmin, async (req: AuthRequest, res: Response) => {
    const id = parseId(req.params['id']);
    if (!id) {
      res.status(400).json({ error: 'Invalid inquiry ID' });
      return;
    }
    const parsed = inquiryStatusSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid status value' });
      return;
    }
    try {
      const updated = await updateInquiryStatus(id, parsed.data.status);
      if (!updated) {
        res.status(404).json({ error: 'Inquiry not found' });
        return;
      }
      res.json({ inquiry: updated });
    } catch (error) {
      res.status(500).json({ error: error instanceof Error ? error.message : 'Update failed' });
    }
  });

  app.delete('/api/admin/inquiries/:id', requireAuth, requireAdmin, async (req: AuthRequest, res: Response) => {
    const id = parseId(req.params['id']);
    if (!id) {
      res.status(400).json({ error: 'Invalid inquiry ID' });
      return;
    }
    try {
      const deleted = await deleteInquiry(id);
      if (!deleted) {
        res.status(404).json({ error: 'Inquiry not found' });
        return;
      }
      res.json({ ok: true });
    } catch (error) {
      res.status(500).json({ error: error instanceof Error ? error.message : 'Delete failed' });
    }
  });

  app.post('/api/admin/projects', requireAuth, requireAdmin, async (req: AuthRequest, res: Response) => {
    const parsed = projectCreateSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Validation failed', issues: parsed.error.flatten().fieldErrors });
      return;
    }
    try {
      const created = await createProject(parsed.data);
      res.status(201).json({ project: created });
    } catch (error) {
      res.status(500).json({ error: error instanceof Error ? error.message : 'Create failed' });
    }
  });

  app.patch('/api/admin/projects/:id', requireAuth, requireAdmin, async (req: AuthRequest, res: Response) => {
    const id = parseId(req.params['id']);
    if (!id) {
      res.status(400).json({ error: 'Invalid project ID' });
      return;
    }
    const parsed = projectUpdateSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Validation failed', issues: parsed.error.flatten().fieldErrors });
      return;
    }
    try {
      const updated = await updateProject(id, parsed.data);
      if (!updated) {
        res.status(404).json({ error: 'Project not found' });
        return;
      }
      res.json({ project: updated });
    } catch (error) {
      res.status(500).json({ error: error instanceof Error ? error.message : 'Update failed' });
    }
  });

  app.delete('/api/admin/projects/:id', requireAuth, requireAdmin, async (req: AuthRequest, res: Response) => {
    const id = parseId(req.params['id']);
    if (!id) {
      res.status(400).json({ error: 'Invalid project ID' });
      return;
    }
    try {
      const deleted = await deleteProject(id);
      if (!deleted) {
        res.status(404).json({ error: 'Project not found' });
        return;
      }
      res.json({ ok: true });
    } catch (error) {
      res.status(500).json({ error: error instanceof Error ? error.message : 'Delete failed' });
    }
  });

  app.post('/api/admin/team', requireAuth, requireAdmin, async (req: AuthRequest, res: Response) => {
    const parsed = teamCreateSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Validation failed', issues: parsed.error.flatten().fieldErrors });
      return;
    }
    try {
      const created = await createTeamMember(parsed.data);
      res.status(201).json({ member: created });
    } catch (error) {
      res.status(500).json({ error: error instanceof Error ? error.message : 'Create failed' });
    }
  });

  app.patch('/api/admin/team/:id', requireAuth, requireAdmin, async (req: AuthRequest, res: Response) => {
    const id = parseId(req.params['id']);
    if (!id) {
      res.status(400).json({ error: 'Invalid member ID' });
      return;
    }
    const parsed = teamUpdateSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Validation failed', issues: parsed.error.flatten().fieldErrors });
      return;
    }
    try {
      const updated = await updateTeamMember(id, parsed.data);
      if (!updated) {
        res.status(404).json({ error: 'Member not found' });
        return;
      }
      res.json({ member: updated });
    } catch (error) {
      res.status(500).json({ error: error instanceof Error ? error.message : 'Update failed' });
    }
  });

  app.delete('/api/admin/team/:id', requireAuth, requireAdmin, async (req: AuthRequest, res: Response) => {
    const id = parseId(req.params['id']);
    if (!id) {
      res.status(400).json({ error: 'Invalid member ID' });
      return;
    }
    try {
      const deleted = await deleteTeamMember(id);
      if (!deleted) {
        res.status(404).json({ error: 'Member not found' });
        return;
      }
      res.json({ ok: true });
    } catch (error) {
      res.status(500).json({ error: error instanceof Error ? error.message : 'Delete failed' });
    }
  });

  app.patch('/api/admin/services/:id', requireAuth, requireAdmin, async (req: AuthRequest, res: Response) => {
    const id = parseId(req.params['id']);
    if (!id) {
      res.status(400).json({ error: 'Invalid service ID' });
      return;
    }
    const parsed = serviceUpdateSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Validation failed', issues: parsed.error.flatten().fieldErrors });
      return;
    }
    try {
      const updated = await updateService(id, parsed.data);
      if (!updated) {
        res.status(404).json({ error: 'Service not found' });
        return;
      }
      res.json({ service: updated });
    } catch (error) {
      res.status(500).json({ error: error instanceof Error ? error.message : 'Update failed' });
    }
  });

  app.post('/api/admin/seed', requireAuth, requireAdmin, async (_req: AuthRequest, res: Response) => {
    try {
      const summary = await seedSampleContent();
      res.json({ ok: true, summary });
    } catch (error) {
      res.status(500).json({ error: error instanceof Error ? error.message : 'Seed failed' });
    }
  });

  // Frontend middleware (Vite in dev, built static SPA in prod)
  if (process.env['NODE_ENV'] !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.use((req, res) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ error: 'API route not found' });
        return;
      }
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const port = Number(process.env['PORT'] || 3000);
  const server = app.listen(port, '0.0.0.0', () => {
    console.log(`MAKON server listening on http://0.0.0.0:${port}`);
  });

  let shuttingDown = false;
  const shutdown = () => {
    if (shuttingDown) return;
    shuttingDown = true;
    server.close(() => {
      closePool().finally(() => process.exit(0));
    });
  };
  process.once('SIGTERM', shutdown);
  process.once('SIGINT', shutdown);
}

startServer().catch((err) => {
  console.error('Failed to start MAKON server:', err);
  process.exit(1);
});
