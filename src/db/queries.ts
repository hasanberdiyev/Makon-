import { asc, desc, eq, sql } from 'drizzle-orm';
import { db } from './index.ts';
import {
  inquiries,
  projects,
  services,
  teamMembers,
  users,
} from './schema.ts';
import { SAMPLE_PROJECTS, SAMPLE_SERVICES, SAMPLE_TEAM } from './seed-data.ts';

const DB_ERROR_MSG = 'Database operation failed. Please try again later.';

export async function findUserByUid(uid: string) {
  try {
    const rows = await db.select().from(users).where(eq(users.uid, uid)).limit(1);
    return rows[0] ?? null;
  } catch (error) {
    console.error('findUserByUid error:', error);
    throw new Error(DB_ERROR_MSG, { cause: error });
  }
}

export async function upsertUser(uid: string, email: string, displayName: string) {
  try {
    const envAdminEmail = (process.env['ADMIN_EMAIL'] || '').trim().toLowerCase();
    const isEnvAdmin = Boolean(envAdminEmail && email.trim().toLowerCase() === envAdminEmail);

    const existing = await findUserByUid(uid);
    if (existing) {
      const nextRole = isEnvAdmin ? 'admin' : existing.role;
      const [updated] = await db
        .update(users)
        .set({ email, displayName, role: nextRole })
        .where(eq(users.uid, uid))
        .returning();
      return updated;
    }

    const [created] = await db
      .insert(users)
      .values({
        uid,
        email,
        displayName,
        role: isEnvAdmin ? 'admin' : 'viewer',
      })
      .returning();
    return created;
  } catch (error) {
    console.error('upsertUser error:', error);
    throw new Error(DB_ERROR_MSG, { cause: error });
  }
}

export async function countAdmins(): Promise<number> {
  try {
    const [row] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(users)
      .where(eq(users.role, 'admin'));
    return row?.count ?? 0;
  } catch (error) {
    console.error('countAdmins error:', error);
    throw new Error(DB_ERROR_MSG, { cause: error });
  }
}

export async function claimInitialAdmin(uid: string, email: string, displayName: string) {
  try {
    const envAdminEmail = (process.env['ADMIN_EMAIL'] || '').trim().toLowerCase();
    const normalizedEmail = email.trim().toLowerCase();

    if (envAdminEmail && normalizedEmail !== envAdminEmail) {
      return { granted: false as const, reason: 'env_locked' as const };
    }

    return await db.transaction(async (tx) => {
      const [{ count }] = await tx
        .select({ count: sql<number>`count(*)::int` })
        .from(users)
        .where(eq(users.role, 'admin'));

      if (count > 0 && !envAdminEmail) {
        const existing = await tx.select().from(users).where(eq(users.uid, uid)).limit(1);
        if (existing[0]?.role === 'admin') {
          return { granted: true as const, user: existing[0] };
        }
        return { granted: false as const, reason: 'already_claimed' as const };
      }

      const [updated] = await tx
        .insert(users)
        .values({ uid, email, displayName, role: 'admin' })
        .onConflictDoUpdate({
          target: users.uid,
          set: { email, displayName, role: 'admin' },
        })
        .returning();

      return { granted: true as const, user: updated };
    });
  } catch (error) {
    console.error('claimInitialAdmin error:', error);
    throw new Error(DB_ERROR_MSG, { cause: error });
  }
}

export async function listProjects(category?: string) {
  try {
    if (category && ['residential', 'commercial', 'architecture'].includes(category)) {
      return await db
        .select()
        .from(projects)
        .where(eq(projects.category, category))
        .orderBy(asc(projects.sortOrder), desc(projects.createdAt));
    }
    return await db
      .select()
      .from(projects)
      .orderBy(asc(projects.sortOrder), desc(projects.createdAt));
  } catch (error) {
    console.error('listProjects error:', error);
    throw new Error(DB_ERROR_MSG, { cause: error });
  }
}

export async function getProjectBySlug(slug: string) {
  try {
    const rows = await db.select().from(projects).where(eq(projects.slug, slug)).limit(1);
    return rows[0] ?? null;
  } catch (error) {
    console.error('getProjectBySlug error:', error);
    throw new Error(DB_ERROR_MSG, { cause: error });
  }
}

export async function createProject(data: typeof projects.$inferInsert) {
  try {
    const [created] = await db.insert(projects).values(data).returning();
    return created;
  } catch (error) {
    console.error('createProject error:', error);
    throw new Error(DB_ERROR_MSG, { cause: error });
  }
}

export async function updateProject(id: number, data: Partial<typeof projects.$inferInsert>) {
  try {
    const [updated] = await db
      .update(projects)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(projects.id, id))
      .returning();
    return updated ?? null;
  } catch (error) {
    console.error('updateProject error:', error);
    throw new Error(DB_ERROR_MSG, { cause: error });
  }
}

export async function deleteProject(id: number) {
  try {
    const [deleted] = await db.delete(projects).where(eq(projects.id, id)).returning();
    return deleted ?? null;
  } catch (error) {
    console.error('deleteProject error:', error);
    throw new Error(DB_ERROR_MSG, { cause: error });
  }
}

export async function listServices() {
  try {
    return await db.select().from(services).orderBy(asc(services.sortOrder));
  } catch (error) {
    console.error('listServices error:', error);
    throw new Error(DB_ERROR_MSG, { cause: error });
  }
}

export async function updateService(id: number, data: Partial<typeof services.$inferInsert>) {
  try {
    const [updated] = await db
      .update(services)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(services.id, id))
      .returning();
    return updated ?? null;
  } catch (error) {
    console.error('updateService error:', error);
    throw new Error(DB_ERROR_MSG, { cause: error });
  }
}

export async function listTeamMembers() {
  try {
    return await db.select().from(teamMembers).orderBy(asc(teamMembers.sortOrder));
  } catch (error) {
    console.error('listTeamMembers error:', error);
    throw new Error(DB_ERROR_MSG, { cause: error });
  }
}

export async function createTeamMember(data: typeof teamMembers.$inferInsert) {
  try {
    const [created] = await db.insert(teamMembers).values(data).returning();
    return created;
  } catch (error) {
    console.error('createTeamMember error:', error);
    throw new Error(DB_ERROR_MSG, { cause: error });
  }
}

export async function updateTeamMember(
  id: number,
  data: Partial<typeof teamMembers.$inferInsert>,
) {
  try {
    const [updated] = await db
      .update(teamMembers)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(teamMembers.id, id))
      .returning();
    return updated ?? null;
  } catch (error) {
    console.error('updateTeamMember error:', error);
    throw new Error(DB_ERROR_MSG, { cause: error });
  }
}

export async function deleteTeamMember(id: number) {
  try {
    const [deleted] = await db.delete(teamMembers).where(eq(teamMembers.id, id)).returning();
    return deleted ?? null;
  } catch (error) {
    console.error('deleteTeamMember error:', error);
    throw new Error(DB_ERROR_MSG, { cause: error });
  }
}

export async function createInquiry(data: typeof inquiries.$inferInsert) {
  try {
    const [created] = await db.insert(inquiries).values(data).returning();
    return created;
  } catch (error) {
    console.error('createInquiry error:', error);
    throw new Error(DB_ERROR_MSG, { cause: error });
  }
}

export async function listInquiries() {
  try {
    return await db.select().from(inquiries).orderBy(desc(inquiries.createdAt));
  } catch (error) {
    console.error('listInquiries error:', error);
    throw new Error(DB_ERROR_MSG, { cause: error });
  }
}

export async function updateInquiryStatus(id: number, status: string) {
  try {
    const [updated] = await db
      .update(inquiries)
      .set({ status })
      .where(eq(inquiries.id, id))
      .returning();
    return updated ?? null;
  } catch (error) {
    console.error('updateInquiryStatus error:', error);
    throw new Error(DB_ERROR_MSG, { cause: error });
  }
}

export async function deleteInquiry(id: number) {
  try {
    const [deleted] = await db.delete(inquiries).where(eq(inquiries.id, id)).returning();
    return deleted ?? null;
  } catch (error) {
    console.error('deleteInquiry error:', error);
    throw new Error(DB_ERROR_MSG, { cause: error });
  }
}

export async function seedSampleContent() {
  try {
    for (const p of SAMPLE_PROJECTS) {
      await db.insert(projects).values(p).onConflictDoNothing({ target: projects.slug });
    }
    for (const s of SAMPLE_SERVICES) {
      await db.insert(services).values(s).onConflictDoNothing({ target: services.slug });
    }
    for (const t of SAMPLE_TEAM) {
      await db.insert(teamMembers).values(t).onConflictDoNothing({ target: teamMembers.slug });
    }
    return {
      projects: SAMPLE_PROJECTS.length,
      services: SAMPLE_SERVICES.length,
      team: SAMPLE_TEAM.length,
    };
  } catch (error) {
    console.error('seedSampleContent error:', error);
    throw new Error(DB_ERROR_MSG, { cause: error });
  }
}
