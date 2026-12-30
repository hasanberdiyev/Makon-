import type { Request, Response, NextFunction } from 'express';
import type { DecodedIdToken } from 'firebase-admin/auth';
import { adminAuth } from '../lib/firebase-admin.ts';
import { findUserByUid } from '../db/queries.ts';

export interface AuthRequest extends Request {
  user?: DecodedIdToken;
  userRole?: string;
}

export const requireAuth = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Unauthorized: Missing token' });
    return;
  }

  const token = authHeader.slice('Bearer '.length).trim();
  if (!token) {
    res.status(401).json({ error: 'Unauthorized: Empty token' });
    return;
  }

  try {
    req.user = await adminAuth.verifyIdToken(token);
    next();
  } catch (error) {
    console.error('Error verifying Firebase ID token:', error);
    res.status(401).json({ error: 'Unauthorized: Invalid token' });
  }
};

export const requireAdmin = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  if (!req.user?.uid) {
    res.status(401).json({ error: 'Unauthorized' });
    return;
  }

  try {
    const dbUser = await findUserByUid(req.user.uid);
    const envAdminEmail = (process.env['ADMIN_EMAIL'] || '').trim().toLowerCase();
    const tokenEmail = (req.user.email || '').trim().toLowerCase();

    const isEnvAdmin = Boolean(envAdminEmail && tokenEmail && envAdminEmail === tokenEmail);
    const isDbAdmin = dbUser?.role === 'admin';

    if (!isEnvAdmin && !isDbAdmin) {
      res.status(403).json({ error: 'Forbidden: Studio admin access required' });
      return;
    }

    req.userRole = 'admin';
    next();
  } catch (error) {
    console.error('Admin verification failed:', error);
    res.status(500).json({ error: 'Unable to verify permissions' });
  }
};
