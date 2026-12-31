import { getDatabase } from "@netlify/database";
import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "@shared/schema";

type DrizzleDb = ReturnType<typeof drizzle<typeof schema>>;

let dbInstance: DrizzleDb | undefined;

function resolvePool(): pg.Pool {
  if (process.env.NETLIFY_DB_URL || process.env.DATABASE_URL) {
    const connectionString = process.env.NETLIFY_DB_URL ?? process.env.DATABASE_URL!;
    return new pg.Pool({ connectionString });
  }
  return getDatabase().pool;
}

function getDb(): DrizzleDb {
  if (!dbInstance) {
    dbInstance = drizzle(resolvePool(), { schema });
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