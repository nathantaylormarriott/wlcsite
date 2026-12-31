import { db } from "./db";
import { users, moduleSubmissions, facilitatorModuleCompletions, participantFeedback, facilitatorFeedbackForms, interestRegistrations, type InsertUser, type User, type InsertModuleSubmission, type ModuleSubmission, type FacilitatorModuleCompletion, type InsertFacilitatorModuleCompletion, type ParticipantFeedback, type InsertParticipantFeedback, type FacilitatorFeedbackForm, type InsertFacilitatorFeedbackForm, type InterestRegistration, type InsertInterestRegistration } from "@shared/schema";
import { eq, ne, and, inArray, desc } from "drizzle-orm";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getAllUsers(): Promise<User[]>;
  getParticipants(): Promise<User[]>;
  deleteUser(id: number): Promise<boolean>;
  updateUserPassword(id: number, password: string): Promise<User | undefined>;
  updateUserProfilePhoto(id: number, profilePhoto: string): Promise<User | undefined>;
  
  getModuleSubmissions(userId: number): Promise<ModuleSubmission[]>;
  getModuleSubmission(userId: number, weekNumber: number): Promise<ModuleSubmission | undefined>;
  createModuleSubmission(submission: InsertModuleSubmission): Promise<ModuleSubmission>;
  getAllSubmissionsForWeek(weekNumber: number): Promise<(ModuleSubmission & { user: User })[]>;
  getBatchSubmissions(userIds: number[], weekNumbers: number[]): Promise<(ModuleSubmission & { user: User })[]>;
  
  getFacilitators(): Promise<User[]>;
  getFacilitatorModuleCompletions(facilitatorId: number): Promise<FacilitatorModuleCompletion[]>;
  getFacilitatorModuleCompletion(facilitatorId: number, weekNumber: number): Promise<FacilitatorModuleCompletion | undefined>;
  createFacilitatorModuleCompletion(completion: InsertFacilitatorModuleCompletion): Promise<FacilitatorModuleCompletion>;
  
  getParticipantFeedback(participantId: number): Promise<(ParticipantFeedback & { facilitator: User })[]>;
  createParticipantFeedback(feedback: InsertParticipantFeedback): Promise<ParticipantFeedback>;

  getAllFacilitatorFeedbackForms(): Promise<FacilitatorFeedbackForm[]>;
  createFacilitatorFeedbackForm(form: InsertFacilitatorFeedbackForm): Promise<FacilitatorFeedbackForm>;

  createInterestRegistration(data: InsertInterestRegistration): Promise<InterestRegistration>;
  getAllInterestRegistrations(): Promise<InterestRegistration[]>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getAllUsers(): Promise<User[]> {
    return await db.select().from(users).where(ne(users.role, "admin"));
  }

  async getParticipants(): Promise<User[]> {
    return await db.select().from(users).where(eq(users.role, "participant"));
  }

  async deleteUser(id: number): Promise<boolean> {
    const result = await db.delete(users).where(eq(users.id, id)).returning();
    return result.length > 0;
  }

  async updateUserPassword(id: number, password: string): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set({ password })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async updateUserProfilePhoto(id: number, profilePhoto: string): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set({ profilePhoto })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async getModuleSubmissions(userId: number): Promise<ModuleSubmission[]> {
    return await db
      .select()
      .from(moduleSubmissions)
      .where(eq(moduleSubmissions.userId, userId))
      .orderBy(moduleSubmissions.weekNumber);
  }

  async getModuleSubmission(userId: number, weekNumber: number): Promise<ModuleSubmission | undefined> {
    const [submission] = await db
      .select()
      .from(moduleSubmissions)
      .where(
        and(
          eq(moduleSubmissions.userId, userId),
          eq(moduleSubmissions.weekNumber, weekNumber)
        )
      );
    return submission;
  }

  async createModuleSubmission(submission: InsertModuleSubmission): Promise<ModuleSubmission> {
    const [result] = await db.insert(moduleSubmissions).values(submission).returning();
    return result;
  }

  async getAllSubmissionsForWeek(weekNumber: number): Promise<(ModuleSubmission & { user: User })[]> {
    const submissions = await db
      .select()
      .from(moduleSubmissions)
      .innerJoin(users, eq(moduleSubmissions.userId, users.id))
      .where(eq(moduleSubmissions.weekNumber, weekNumber));
    
    return submissions.map(s => ({
      ...s.module_submissions,
      user: s.users
    }));
  }

  async getBatchSubmissions(userIds: number[], weekNumbers: number[]): Promise<(ModuleSubmission & { user: User })[]> {
    if (userIds.length === 0 || weekNumbers.length === 0) {
      return [];
    }
    const submissions = await db
      .select()
      .from(moduleSubmissions)
      .innerJoin(users, eq(moduleSubmissions.userId, users.id))
      .where(
        and(
          inArray(moduleSubmissions.userId, userIds),
          inArray(moduleSubmissions.weekNumber, weekNumbers)
        )
      )
      .orderBy(users.name, moduleSubmissions.weekNumber);
    
    return submissions.map(s => ({
      ...s.module_submissions,
      user: s.users
    }));
  }

  async getFacilitators(): Promise<User[]> {
    return await db.select().from(users).where(eq(users.role, "facilitator"));
  }

  async getFacilitatorModuleCompletions(facilitatorId: number): Promise<FacilitatorModuleCompletion[]> {
    return await db
      .select()
      .from(facilitatorModuleCompletions)
      .where(eq(facilitatorModuleCompletions.facilitatorId, facilitatorId))
      .orderBy(facilitatorModuleCompletions.weekNumber);
  }

  async getFacilitatorModuleCompletion(facilitatorId: number, weekNumber: number): Promise<FacilitatorModuleCompletion | undefined> {
    const [completion] = await db
      .select()
      .from(facilitatorModuleCompletions)
      .where(
        and(
          eq(facilitatorModuleCompletions.facilitatorId, facilitatorId),
          eq(facilitatorModuleCompletions.weekNumber, weekNumber)
        )
      );
    return completion;
  }

  async createFacilitatorModuleCompletion(completion: InsertFacilitatorModuleCompletion): Promise<FacilitatorModuleCompletion> {
    const [result] = await db.insert(facilitatorModuleCompletions).values(completion).returning();
    return result;
  }

  async getParticipantFeedback(participantId: number): Promise<(ParticipantFeedback & { facilitator: User })[]> {
    const feedback = await db
      .select()
      .from(participantFeedback)
      .innerJoin(users, eq(participantFeedback.facilitatorId, users.id))
      .where(eq(participantFeedback.participantId, participantId))
      .orderBy(desc(participantFeedback.submittedAt));
    
    return feedback.map(f => ({
      ...f.participant_feedback,
      facilitator: f.users
    }));
  }

  async createParticipantFeedback(feedback: InsertParticipantFeedback): Promise<ParticipantFeedback> {
    const [result] = await db.insert(participantFeedback).values(feedback).returning();
    return result;
  }

  async getAllFacilitatorFeedbackForms(): Promise<FacilitatorFeedbackForm[]> {
    return await db
      .select()
      .from(facilitatorFeedbackForms)
      .orderBy(desc(facilitatorFeedbackForms.submittedAt));
  }

  async createFacilitatorFeedbackForm(form: InsertFacilitatorFeedbackForm): Promise<FacilitatorFeedbackForm> {
    const [result] = await db.insert(facilitatorFeedbackForms).values(form).returning();
    return result;
  }

  async createInterestRegistration(data: InsertInterestRegistration): Promise<InterestRegistration> {
    const [result] = await db.insert(interestRegistrations).values(data).returning();
    return result;
  }

  async getAllInterestRegistrations(): Promise<InterestRegistration[]> {
    return await db
      .select()
      .from(interestRegistrations)
      .orderBy(desc(interestRegistrations.submittedAt));
  }
}

export const storage = new DatabaseStorage();
