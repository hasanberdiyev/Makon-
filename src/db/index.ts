import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema.ts';

declare global {
  var _postgresPool: Pool | undefined;
}

const IDLE_DISCONNECT_CODES = new Set(['ECONNRESET', 'EPIPE', 'ETIMEDOUT', '57P01', '57P02', '57P03']);

function isIdleDisconnect(err: Error & { code?: string }): boolean {
  if (err.code && IDLE_DISCONNECT_CODES.has(err.code)) {
    return true;
  }
  const msg = err.message || '';
  return (
    msg.includes('Connection terminated unexpectedly') ||
    msg.includes('Connection terminated due to connection timeout') ||
    msg.includes('server closed the connection unexpectedly')
  );
}

export const createPool = () => {
  if (!global._postgresPool) {
    global._postgresPool = new Pool({
      host: process.env['SQL_HOST'],
      user: process.env['SQL_USER'],
      password: process.env['SQL_PASSWORD'],
      database: process.env['SQL_DB_NAME'],
      max: 5,
      idleTimeoutMillis: 5000,
      connectionTimeoutMillis: 15000,
      keepAlive: true,
      keepAliveInitialDelayMillis: 5000,
    });

    global._postgresPool.on('error', (err: Error & { code?: string }) => {
      // pg.Pool automatically evicts errored idle clients and creates a fresh
      // connection on the next incoming request. Avoid logging raw internal
      // socket/client state on normal scale-to-zero or proxy idle closures.
      if (isIdleDisconnect(err)) {
        return;
      }
      console.error('SQL pool error:', err.code ? `${err.code}: ${err.message}` : err.message);
    });
  }
  return global._postgresPool;
};

export async function closePool(): Promise<void> {
  if (global._postgresPool) {
    const activePool = global._postgresPool;
    global._postgresPool = undefined;
    await activePool.end().catch(() => {
      // ignore socket errors during graceful shutdown
    });
  }
}

const pool = createPool();
export const db = drizzle(pool, { schema });
