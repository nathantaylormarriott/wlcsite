/**
 * TEMPORARY — remove after production data migration (see MIGRATION.md).
 * HTTP import API for Replit agent; guarded by IMPORT_TOKEN.
 */
import type { Express, Request, Response, NextFunction } from "express";
import { createHash, timingSafeEqual } from "crypto";
import pg from "pg";
import { getDatabase } from "@netlify/database";

/** Netlify buffered request limit is 6 MB (~4.5 MB effective); stay under that. */
export const MIGRATION_IMPORT_MAX_BODY_BYTES = 4_500_000;
export const MIGRATION_IMPORT_MAX_ROWS_PER_BATCH = 50;

const MIGRATION_PATH = "/api/admin/migration-import";

const IMPORT_TABLES = {
  users: {
    columns: [
      "id",
      "name",
      "email",
      "password",
      "role",
      "profile_photo",
      "created_at",
    ] as const,
    jsonb: new Set<string>(),
  },
  module_submissions: {
    columns: [
      "id",
      "user_id",
      "week_number",
      "leadership_growth",
      "advocacy_project",
      "journal_entry",
      "submitted_at",
    ] as const,
    jsonb: new Set(["leadership_growth", "advocacy_project"]),
  },
  participant_feedback: {
    columns: [
      "id",
      "participant_id",
      "facilitator_id",
      "week_number",
      "feedback",
      "submitted_at",
    ] as const,
    jsonb: new Set<string>(),
  },
  facilitator_feedback_forms: {
    columns: [
      "id",
      "facilitator_name",
      "session_topic",
      "session_date",
      "location",
      "session_duration",
      "number_of_participants",
      "form_data",
      "submitted_at",
    ] as const,
    jsonb: new Set(["form_data"]),
  },
  facilitator_module_completions: {
    columns: [
      "id",
      "facilitator_id",
      "week_number",
      "completed_at",
    ] as const,
    jsonb: new Set<string>(),
  },
} as const;

type ImportTable = keyof typeof IMPORT_TABLES;

function configuredImportToken(): string | undefined {
  const raw = process.env.IMPORT_TOKEN;
  if (raw === undefined || raw === null) return undefined;
  const trimmed = raw.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

function constantTimeEqual(a: string, b: string): boolean {
  const ha = createHash("sha256").update(a, "utf8").digest();
  const hb = createHash("sha256").update(b, "utf8").digest();
  return timingSafeEqual(ha, hb);
}

function resolvePool(): pg.Pool {
  if (process.env.NETLIFY_DB_URL || process.env.DATABASE_URL) {
    const connectionString = process.env.NETLIFY_DB_URL ?? process.env.DATABASE_URL!;
    return new pg.Pool({ connectionString });
  }
  return getDatabase().pool;
}

let poolSingleton: pg.Pool | undefined;
function pool(): pg.Pool {
  if (!poolSingleton) poolSingleton = resolvePool();
  return poolSingleton;
}

let interestSmokeCleanupDone = false;

async function cleanupInterestRegistrationSmokeRow(): Promise<void> {
  if (interestSmokeCleanupDone) return;
  const p = pool();
  await p.query("DELETE FROM interest_registrations WHERE id = 1");
  await p.query(
    `SELECT setval(
      pg_get_serial_sequence('interest_registrations', 'id'),
      COALESCE((SELECT MAX(id) FROM interest_registrations), 1)
    )`
  );
  interestSmokeCleanupDone = true;
}

function migrationImportGate(req: Request, res: Response, next: NextFunction): void {
  const expected = configuredImportToken();
  if (!expected) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  const header = req.headers.authorization;
  if (typeof header !== "string" || !header.startsWith("Bearer ")) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  const provided = header.slice("Bearer ".length).trim();
  if (!constantTimeEqual(provided, expected)) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  next();
}

function parseTimestamp(value: unknown): Date | string | null {
  if (value === null || value === undefined) return null;
  if (value instanceof Date) return value;
  if (typeof value === "string") return value;
  return null;
}

function rowToValues(
  table: ImportTable,
  row: Record<string, unknown>
): unknown[] {
  const meta = IMPORT_TABLES[table];
  return meta.columns.map((col) => {
    const value = row[col];
    if (meta.jsonb.has(col)) {
      if (value === null || value === undefined) return null;
      if (typeof value === "string") return value;
      return JSON.stringify(value);
    }
    if (col.endsWith("_at") || col === "created_at") {
      return parseTimestamp(value);
    }
    if (col === "password" && typeof value === "string") {
      return value;
    }
    return value === undefined ? null : value;
  });
}

async function resetAllSequences(client: pg.PoolClient): Promise<void> {
  const tables = [
    "users",
    "module_submissions",
    "participant_feedback",
    "facilitator_feedback_forms",
    "facilitator_module_completions",
  ] as const;
  for (const table of tables) {
    await client.query(
      `SELECT setval(
        pg_get_serial_sequence($1, 'id'),
        COALESCE((SELECT MAX(id) FROM ${table}), 1)
      )`,
      [table]
    );
  }
}

async function getStatus(): Promise<Record<string, { count: number; maxId: number | null }>> {
  const p = pool();
  const out: Record<string, { count: number; maxId: number | null }> = {};
  for (const table of Object.keys(IMPORT_TABLES) as ImportTable[]) {
    const result = await p.query<{ count: string; max_id: string | null }>(
      `SELECT COUNT(*)::text AS count, MAX(id)::text AS max_id FROM ${table}`
    );
    const row = result.rows[0];
    out[table] = {
      count: Number(row?.count ?? 0),
      maxId: row?.max_id !== null && row?.max_id !== undefined ? Number(row.max_id) : null,
    };
  }
  return out;
}

export function registerMigrationImportRoutes(app: Express): void {
  void cleanupInterestRegistrationSmokeRow().catch(() => {
    /* no row contents logged */
  });

  app.get(MIGRATION_PATH, migrationImportGate, async (_req, res) => {
    try {
      const tables = await getStatus();
      res.json({ tables });
    } catch {
      res.status(500).json({ error: "Internal error" });
    }
  });

  app.post(MIGRATION_PATH, migrationImportGate, async (req, res) => {
    try {
      const contentLength = Number(req.headers["content-length"] ?? 0);
      if (contentLength > MIGRATION_IMPORT_MAX_BODY_BYTES) {
        return res.status(413).json({
          error: "Payload too large",
          maxBodyBytes: MIGRATION_IMPORT_MAX_BODY_BYTES,
          maxRowsPerBatch: MIGRATION_IMPORT_MAX_ROWS_PER_BATCH,
        });
      }

      const body = req.body as Record<string, unknown>;

      if (body.action === "reset-sequences") {
        const client = await pool().connect();
        try {
          await client.query("BEGIN");
          await resetAllSequences(client);
          await client.query("COMMIT");
        } catch (e) {
          await client.query("ROLLBACK");
          throw e;
        } finally {
          client.release();
        }
        const tables = await getStatus();
        return res.json({ ok: true, action: "reset-sequences", tables });
      }

      const table = body.table;
      if (typeof table !== "string" || !(table in IMPORT_TABLES)) {
        return res.status(400).json({
          error: "Invalid table",
          allowed: Object.keys(IMPORT_TABLES),
        });
      }
      const importTable = table as ImportTable;
      const rows = body.rows;
      if (!Array.isArray(rows)) {
        return res.status(400).json({ error: "rows must be an array" });
      }
      if (rows.length > MIGRATION_IMPORT_MAX_ROWS_PER_BATCH) {
        return res.status(400).json({
          error: "Too many rows",
          maxRowsPerBatch: MIGRATION_IMPORT_MAX_ROWS_PER_BATCH,
        });
      }

      const final = body.final === true;
      const meta = IMPORT_TABLES[importTable];
      const colList = meta.columns.join(", ");
      const placeholders = meta.columns.map((_, i) => {
        const col = meta.columns[i];
        if (meta.jsonb.has(col)) return `$${i + 1}::jsonb`;
        return `$${i + 1}`;
      });
      const sql = `INSERT INTO ${importTable} (${colList}) VALUES (${placeholders.join(", ")}) ON CONFLICT (id) DO NOTHING RETURNING id`;

      const client = await pool().connect();
      let inserted = 0;
      try {
        await client.query("BEGIN");
        for (const rawRow of rows) {
          if (rawRow === null || typeof rawRow !== "object" || Array.isArray(rawRow)) {
            await client.query("ROLLBACK");
            return res.status(400).json({ error: "Each row must be an object" });
          }
          const values = rowToValues(importTable, rawRow as Record<string, unknown>);
          const result = await client.query(sql, values);
          inserted += result.rowCount ?? 0;
        }
        await client.query("COMMIT");
      } catch (e) {
        await client.query("ROLLBACK");
        throw e;
      } finally {
        client.release();
      }

      const skipped = rows.length - inserted;
      return res.json({
        table: importTable,
        received: rows.length,
        inserted,
        skipped,
        final,
      });
    } catch {
      return res.status(500).json({ error: "Internal error" });
    }
  });
}

/** True when IMPORT_TOKEN is configured (endpoint active). */
export function isMigrationImportEnabled(): boolean {
  return configuredImportToken() !== undefined;
}