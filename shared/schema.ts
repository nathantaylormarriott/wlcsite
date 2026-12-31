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
  // Optional special sections
  preProgrammeSurvey?: QuestionItem[];
  postProgrammeSurvey?: QuestionItem[];
  midProgrammeReview?: QuestionItem[];
  evaluationCriteria?: QuestionItem[];
  sessionReflection?: QuestionItem[];
}

export interface QuestionItem {
  id: string;
  question: string;
  type: "text" | "textarea" | "checkbox" | "scale" | "radio";
  options?: string[];
  min?: number;
  max?: number;
}

export const facilitatorModuleCompletions = pgTable("facilitator_module_completions", {
  id: serial("id").primaryKey(),
  facilitatorId: integer("facilitator_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  weekNumber: integer("week_number").notNull(),
  completedAt: timestamp("completed_at").defaultNow(),
});

export const insertFacilitatorModuleCompletionSchema = createInsertSchema(facilitatorModuleCompletions).omit({
  id: true,
  completedAt: true,
});

export type FacilitatorModuleCompletion = typeof facilitatorModuleCompletions.$inferSelect;
export type InsertFacilitatorModuleCompletion = z.infer<typeof insertFacilitatorModuleCompletionSchema>;

export interface FacilitatorModuleContent {
  weekNumber: number;
  title: string;
  duration: string;
  month: string;
  learningOutcomes: string[];
  materialsNeeded: string[];
  roomSetup: string[];
  aboutSession: {
    description: string;
    whatWeWant: string[];
    sessionFlow: string[];
    facilitationStyle: string[];
  };
  sessionBreakdown: SessionSection[];
}

export interface SessionSection {
  title: string;
  facilitatorScript?: string;
  content: string[];
  activities?: ActivityItem[];
  discussionQuestions?: string[];
  journalPrompt?: string;
}

export interface ActivityItem {
  name: string;
  instructions: string[];
}

export const facilitatorFeedbackForms = pgTable("facilitator_feedback_forms", {
  id: serial("id").primaryKey(),
  facilitatorName: text("facilitator_name").notNull(),
  sessionTopic: text("session_topic").notNull(),
  sessionDate: text("session_date").notNull(),
  location: text("location").notNull(),
  sessionDuration: text("session_duration").notNull(),
  numberOfParticipants: text("number_of_participants").notNull(),
  formData: jsonb("form_data").notNull(),
  submittedAt: timestamp("submitted_at").defaultNow(),
});

export const insertFacilitatorFeedbackFormSchema = createInsertSchema(facilitatorFeedbackForms).omit({
  id: true,
  submittedAt: true,
});

export type FacilitatorFeedbackForm = typeof facilitatorFeedbackForms.$inferSelect;
export type InsertFacilitatorFeedbackForm = z.infer<typeof insertFacilitatorFeedbackFormSchema>;

export const participantFeedback = pgTable("participant_feedback", {
  id: serial("id").primaryKey(),
  participantId: integer("participant_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  facilitatorId: integer("facilitator_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  weekNumber: integer("week_number").notNull(),
  feedback: text("feedback").notNull(),
  submittedAt: timestamp("submitted_at").defaultNow(),
});

export const insertParticipantFeedbackSchema = createInsertSchema(participantFeedback).omit({
  id: true,
  submittedAt: true,
});

export type ParticipantFeedback = typeof participantFeedback.$inferSelect;
export type InsertParticipantFeedback = z.infer<typeof insertParticipantFeedbackSchema>;

export const interestRegistrations = pgTable("interest_registrations", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  postcode: text("postcode").notNull(),
  reason: text("reason").notNull(),
  submittedAt: timestamp("submitted_at").defaultNow(),
});

export const insertInterestRegistrationSchema = createInsertSchema(interestRegistrations).omit({
  id: true,
  submittedAt: true,
});

export type InterestRegistration = typeof interestRegistrations.$inferSelect;
export type InsertInterestRegistration = z.infer<typeof insertInterestRegistrationSchema>;
