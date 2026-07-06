import { Pool } from "pg";
import type { User } from "@/types/auth";
import { env } from "@/lib/env";

declare global {
  var pgPool: Pool | undefined;
}

function getPool(): Pool {
  if (!global.pgPool) {
    global.pgPool = new Pool({
      connectionString: env.DATABASE_URL,
    });
  }

  return global.pgPool;
}

interface UserRow {
  id: string;
  email: string;
  password_hash: string;
  created_at: Date;
}

function mapUserRow(row: UserRow): User {
  return {
    id: row.id,
    email: row.email,
    passwordHash: row.password_hash,
    createdAt: row.created_at,
  };
}

export async function getUserByEmail(email: string): Promise<User | null> {
  const pool = getPool();
  const result = await pool.query<UserRow>(
    "SELECT id, email, password_hash, created_at FROM auth_scaffold_users WHERE email = $1 LIMIT 1",
    [email],
  );

  const row = result.rows[0];
  return row ? mapUserRow(row) : null;
}

export async function getUserById(id: string): Promise<User | null> {
  const pool = getPool();
  const result = await pool.query<UserRow>(
    "SELECT id, email, password_hash, created_at FROM auth_scaffold_users WHERE id = $1 LIMIT 1",
    [id],
  );

  const row = result.rows[0];
  return row ? mapUserRow(row) : null;
}

export async function createUser(
  email: string,
  passwordHash: string,
): Promise<User> {
  const pool = getPool();
  const result = await pool.query<UserRow>(
    "INSERT INTO auth_scaffold_users (email, password_hash) VALUES ($1, $2) RETURNING id, email, password_hash, created_at",
    [email, passwordHash],
  );

  const row = result.rows[0];
  if (!row) {
    throw new Error("User insert returned no rows.");
  }

  return mapUserRow(row);
}
