import { pgTable, text, serial, boolean, timestamp, integer, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  role: text("role", { enum: ["participant", "facilitator", "admin"] }).notNull().default("participant"),
  profilePhoto: text("profile_photo"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  name: true,
  email: true,
  password: true,
  role: true,
});

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export const moduleSubmissions = pgTable("module_submissions", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  weekNumber: integer("week_number").notNull(),
  leadershipGrowth: jsonb("leadership_growth"),
  advocacyProject: jsonb("advocacy_project"),
  journalEntry: text("journal_entry"),
  submittedAt: timestamp("submitted_at").defaultNow(),
});

export const insertModuleSubmissionSchema = createInsertSchema(moduleSubmissions).omit({
  id: true,
  submittedAt: true,
});

export type ModuleSubmission = typeof moduleSubmissions.$inferSelect;
export type InsertModuleSubmission = z.infer<typeof insertModuleSubmissionSchema>;

export interface ModuleContent {
  weekNumber: number;
  title: string;
  tagline: string;
  intention: string;
  whatILearned: string[];
  leadershipGrowthQuestions: QuestionItem[];
  advocacyProjectQuestions: QuestionItem[];
  journalPrompt: string;
}

export interface QuestionItem {
  id: string;
  question: string;
  type: "text" | "textarea" | "checkbox" | "scale";
  options?: string[];
  min?: number;
  max?: number;
}
