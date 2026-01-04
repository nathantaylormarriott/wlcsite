import { db } from "./db";
import { users, moduleSubmissions, type InsertUser, type User, type InsertModuleSubmission, type ModuleSubmission } from "@shared/schema";
import { eq, ne, and } from "drizzle-orm";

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
}

export const storage = new DatabaseStorage();
