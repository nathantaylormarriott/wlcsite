import { drizzle } from "drizzle-orm/node-postgres";
import { getConnectionString } from "@netlify/database";
import pg from "pg";
import * as schema from "@shared/schema";

const { Pool } = pg;

function resolveConnectionString(): string {
  if (process.env.NETLIFY_DB_URL) {
    return process.env.NETLIFY_DB_URL;
  }
  if (process.env.DATABASE_URL) {
    return process.env.DATABASE_URL;
  }
  if (process.env.NETLIFY_BUILD === "true" || process.env.AWS_LAMBDA_FUNCTION_NAME) {
    try {
      return getConnectionString();
    } catch {
      // fall through
    }
  }
  throw new Error(
    "DATABASE_URL or NETLIFY_DB_URL must be set. Did you forget to provision a database?",
  );
}

export const pool = new Pool({ connectionString: resolveConnectionString() });
export const db = drizzle(pool, { schema });