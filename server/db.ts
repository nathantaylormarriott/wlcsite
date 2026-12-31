import { drizzle } from "drizzle-orm/node-postgres";
import { getConnectionString } from "@netlify/database";
import pg from "pg";
import * as schema from "@shared/schema";

const { Pool } = pg;

type DrizzleDb = ReturnType<typeof drizzle<typeof schema>>;

let pool: pg.Pool | undefined;
let dbInstance: DrizzleDb | undefined;

function resolveConnectionString(): string {
  if (process.env.NETLIFY_DB_URL) {
    return process.env.NETLIFY_DB_URL;
  }
  if (process.env.DATABASE_URL) {
    return process.env.DATABASE_URL;
  }
  return getConnectionString();
}

function getPool(): pg.Pool {
  if (!pool) {
    pool = new Pool({ connectionString: resolveConnectionString() });
  }
  return pool;
}

function getDb(): DrizzleDb {
  if (!dbInstance) {
    dbInstance = drizzle(getPool(), { schema });
  }
  return dbInstance;
}

export const db = new Proxy({} as DrizzleDb, {
  get(_target, prop, receiver) {
    const instance = getDb();
    const value = Reflect.get(instance as object, prop, receiver);
    if (typeof value === "function") {
      return (value as (...args: unknown[]) => unknown).bind(instance);
    }
    return value;
  },
});