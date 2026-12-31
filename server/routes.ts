import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api, adminLoginSchema, userLoginSchema, resetPasswordSchema } from "@shared/routes";
import { insertModuleSubmissionSchema, insertFacilitatorModuleCompletionSchema, insertParticipantFeedbackSchema, insertFacilitatorFeedbackFormSchema } from "@shared/schema";
import { moduleContent, getModuleContent } from "@shared/moduleContent";
import { facilitatorModuleContent, getFacilitatorModuleContent } from "@shared/facilitatorModuleContent";
import { z } from "zod";
import { hashPassword, verifyPassword } from "./password";
import { siteConfig } from "@shared/siteConfig";
import { insertInterestRegistrationSchema } from "@shared/schema";
import { registerMigrationImportRoutes } from "./migration-import";

const ADMIN_CREDENTIALS = [
  { email: "tiffany@saathihouse.org", password: "Saathihousewlc2026" },
  { email: "ritambsemedo@gmail.com", password: "Saathihousewlc2026" },
  { email: "nathantaylormarriott@gmail.com", password: "Saathihousewlc2026" },
  { email: "info@saathihouse.org", password: "Saathihousewlc2026" },
  { email: "admin@womenleadingchange.co.uk", password: "Saathihousewlc2026" },
  { email: "support@womenleadingchange.co.uk", password: "Saathihousewlc2026" },
  { email: "hollytaylordunn@outlook.com", password: "Orchid10" },
];

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  registerMigrationImportRoutes(app);

  app.post(api.auth.adminLogin.path, async (req, res) => {
    try {
      const input = adminLoginSchema.parse(req.body);
      const adminMatch = ADMIN_CREDENTIALS.find(
        (admin) => admin.email.toLowerCase() === input.email.toLowerCase() && admin.password === input.password
      );
      
      if (adminMatch) {
        return res.json({ 
          success: true, 
          user: { 
            id: 0, 
            name: "Administrator",
            email: adminMatch.email, 
            password: "", 
            role: "admin" as const,
            profilePhoto: null,
            createdAt: new Date() 
          } 
        });
      }
      
      return res.status(401).json({ message: "Invalid admin credentials" });
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  app.post(api.auth.userLogin.path, async (req, res) => {
    try {
      const { email, password, role } = req.body;
      
      // Demo login - secret access for testing
      if (email === "demo" && password === "demo") {
        const demoRole = role === "facilitator" ? "facilitator" : "participant";
        return res.json({ 
          success: true, 
          user: { 
            id: -1, 
            name: "Demo User",
            email: "demo", 
            password: "", 
            role: demoRole as "participant" | "facilitator",
            profilePhoto: null,
            createdAt: new Date() 
          } 
        });
      }
      
      const input = userLoginSchema.parse(req.body);
      const user = await storage.getUserByEmail(input.email);
      
      if (!user) {
        return res.status(401).json({ message: "Invalid email or password" });
      }
      
      if (!(await verifyPassword(user.password, input.password))) {
        return res.status(401).json({ message: "Invalid email or password" });
      }
      
      return res.json({ success: true, user: { ...user, password: "" } });
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  app.post(api.users.create.path, async (req, res) => {
    try {
      console.log("Creating user with data:", JSON.stringify(req.body));
      const input = api.users.create.input.parse(req.body);
      const existingUser = await storage.getUserByEmail(input.email);
      if (existingUser) {
        return res.status(400).json({ message: "A user with this email already exists" });
      }
      const user = await storage.createUser({
        ...input,
        password: await hashPassword(input.password),
      });
      console.log("User created successfully:", user.id);
      res.status(201).json({ ...user, password: "" });
    } catch (err: any) {
      console.error("Error creating user:", err);
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      if (err.code === '23505') {
        return res.status(400).json({ message: "A user with this email already exists" });
      }
      return res.status(500).json({ message: err.message || "Failed to create user" });
    }
  });

  app.get(api.users.list.path, async (req, res) => {
    try {
      const users = await storage.getAllUsers();
      res.json(users.map(u => ({ ...u, password: "" })));
    } catch (err) {
      throw err;
    }
  });

  app.delete("/api/users/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id, 10);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid user ID" });
      }
      const success = await storage.deleteUser(id);
      if (!success) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json({ success: true });
    } catch (err) {
      throw err;
    }
  });

  app.post(api.users.resetPassword.path, async (req, res) => {
    try {
      const input = resetPasswordSchema.parse(req.body);
      const user = await storage.updateUserPassword(
        input.userId,
        await hashPassword(input.newPassword),
      );
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json({ success: true });
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  app.patch("/api/users/:id/profile-photo", async (req, res) => {
    try {
      const id = parseInt(req.params.id, 10);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid user ID" });
      }
      const { profilePhoto } = req.body;
      const user = await storage.updateUserProfilePhoto(id, profilePhoto);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json({ ...user, password: "" });
    } catch (err) {
      throw err;
    }
  });

  app.get("/api/users/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id, 10);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid user ID" });
      }
      const user = await storage.getUser(id);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json({ ...user, password: "" });
    } catch (err) {
      throw err;
    }
  });

  app.patch("/api/users/:id/profile-photo", async (req, res) => {
    try {
      const id = parseInt(req.params.id, 10);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid user ID" });
      }
      const { profilePhoto } = req.body;
      if (typeof profilePhoto !== "string") {
        return res.status(400).json({ message: "Invalid profile photo data" });
      }
      const user = await storage.updateUserProfilePhoto(id, profilePhoto);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json({ ...user, password: "" });
    } catch (err) {
      throw err;
    }
  });

  app.get("/api/participants", async (req, res) => {
    try {
      const participants = await storage.getParticipants();
      res.json(participants.map(u => ({ ...u, password: "" })));
    } catch (err) {
      throw err;
    }
  });

  app.get("/api/modules/meta", async (req, res) => {
    try {
      res.json(moduleContent.map(m => ({ weekNumber: m.weekNumber, title: m.title, tagline: m.tagline })));
    } catch (err) {
      throw err;
    }
  });

  app.get("/api/modules", async (req, res) => {
    try {
      res.json(moduleContent);
    } catch (err) {
      throw err;
    }
  });

  app.get("/api/modules/:weekNumber", async (req, res) => {
    try {
      const weekNumber = parseInt(req.params.weekNumber, 10);
      if (isNaN(weekNumber) || weekNumber < 1 || weekNumber > 25) {
        return res.status(400).json({ message: "Invalid week number" });
      }
      const content = getModuleContent(weekNumber);
      if (!content) {
        return res.status(404).json({ message: "Module not found" });
      }
      res.json(content);
    } catch (err) {
      throw err;
    }
  });

  app.get("/api/users/:userId/submissions", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId, 10);
      if (isNaN(userId)) {
        return res.status(400).json({ message: "Invalid user ID" });
      }
      const submissions = await storage.getModuleSubmissions(userId);
      res.json(submissions);
    } catch (err) {
      throw err;
    }
  });

  app.get("/api/users/:userId/submissions/:weekNumber", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId, 10);
      const weekNumber = parseInt(req.params.weekNumber, 10);
      if (isNaN(userId) || isNaN(weekNumber)) {
        return res.status(400).json({ message: "Invalid parameters" });
      }
      const submission = await storage.getModuleSubmission(userId, weekNumber);
      if (!submission) {
        return res.status(404).json({ message: "Submission not found" });
      }
      res.json(submission);
    } catch (err) {
      throw err;
    }
  });

  app.post("/api/submissions", async (req, res) => {
    try {
      const input = insertModuleSubmissionSchema.parse(req.body);
      const existing = await storage.getModuleSubmission(input.userId, input.weekNumber);
      if (existing) {
        return res.status(400).json({ message: "Submission for this week already exists" });
      }
      const submission = await storage.createModuleSubmission(input);
      res.status(201).json(submission);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  app.get("/api/submissions/week/:weekNumber", async (req, res) => {
    try {
      const weekNumber = parseInt(req.params.weekNumber, 10);
      if (isNaN(weekNumber)) {
        return res.status(400).json({ message: "Invalid week number" });
      }
      const submissions = await storage.getAllSubmissionsForWeek(weekNumber);
      res.json(submissions.map(s => ({
        ...s,
        user: { ...s.user, password: "" }
      })));
    } catch (err) {
      throw err;
    }
  });

  app.post("/api/submissions/batch", async (req, res) => {
    try {
      const { userIds, weekNumbers } = req.body;
      if (!Array.isArray(userIds) || !Array.isArray(weekNumbers)) {
        return res.status(400).json({ message: "userIds and weekNumbers must be arrays" });
      }
      const submissions = await storage.getBatchSubmissions(userIds, weekNumbers);
      res.json(submissions);
    } catch (err) {
      throw err;
    }
  });

  app.get("/api/facilitators", async (req, res) => {
    try {
      const facilitators = await storage.getFacilitators();
      res.json(facilitators.map(u => ({ ...u, password: "" })));
    } catch (err) {
      throw err;
    }
  });

  app.get("/api/facilitator-modules/meta", async (req, res) => {
    try {
      res.json(facilitatorModuleContent.map(m => ({ weekNumber: m.weekNumber, title: m.title, month: m.month })));
    } catch (err) {
      throw err;
    }
  });

  app.get("/api/facilitator-modules", async (req, res) => {
    try {
      res.json(facilitatorModuleContent);
    } catch (err) {
      throw err;
    }
  });

  app.get("/api/facilitator-modules/:weekNumber", async (req, res) => {
    try {
      const weekNumber = parseInt(req.params.weekNumber, 10);
      if (isNaN(weekNumber) || weekNumber < 1 || weekNumber > 20) {
        return res.status(400).json({ message: "Invalid week number" });
      }
      const content = getFacilitatorModuleContent(weekNumber);
      if (!content) {
        return res.status(404).json({ message: "Facilitator module not found" });
      }
      res.json(content);
    } catch (err) {
      throw err;
    }
  });

  app.get("/api/facilitators/:facilitatorId/completions", async (req, res) => {
    try {
      const facilitatorId = parseInt(req.params.facilitatorId, 10);
      if (isNaN(facilitatorId)) {
        return res.status(400).json({ message: "Invalid facilitator ID" });
      }
      const completions = await storage.getFacilitatorModuleCompletions(facilitatorId);
      res.json(completions);
    } catch (err) {
      throw err;
    }
  });

  app.post("/api/facilitator-completions", async (req, res) => {
    try {
      const input = insertFacilitatorModuleCompletionSchema.parse(req.body);
      const existing = await storage.getFacilitatorModuleCompletion(input.facilitatorId, input.weekNumber);
      if (existing) {
        return res.status(400).json({ message: "Module already marked as completed" });
      }
      const completion = await storage.createFacilitatorModuleCompletion(input);
      res.status(201).json(completion);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  app.get("/api/feedback/:participantId", async (req, res) => {
    try {
      const participantId = parseInt(req.params.participantId, 10);
      if (isNaN(participantId)) {
        return res.status(400).json({ message: "Invalid participant ID" });
      }
      const feedback = await storage.getParticipantFeedback(participantId);
      res.json(feedback.map(f => ({
        ...f,
        facilitator: { ...f.facilitator, password: "" }
      })));
    } catch (err) {
      throw err;
    }
  });

  app.post("/api/feedback", async (req, res) => {
    try {
      const input = insertParticipantFeedbackSchema.parse(req.body);
      const feedback = await storage.createParticipantFeedback(input);
      res.status(201).json(feedback);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  app.get("/api/facilitator-feedback-forms", async (req, res) => {
    try {
      const forms = await storage.getAllFacilitatorFeedbackForms();
      res.json(forms);
    } catch (err) {
      throw err;
    }
  });

  app.post("/api/facilitator-feedback-forms", async (req, res) => {
    try {
      const input = insertFacilitatorFeedbackFormSchema.parse(req.body);
      const form = await storage.createFacilitatorFeedbackForm(input);
      res.status(201).json(form);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  function interestRegistrationClosingDate(): string | null {
    return process.env.INTEREST_REGISTRATION_CLOSING_DATE ?? siteConfig.interestRegistrationClosingDate;
  }

  function isInterestRegistrationOpen(): boolean {
    const closing = interestRegistrationClosingDate();
    if (!closing) return true;
    const end = new Date(`${closing}T23:59:59.999Z`);
    return Number.isNaN(end.getTime()) ? true : Date.now() <= end.getTime();
  }

  app.get("/api/public/site-config", (_req, res) => {
    res.json({
      programme: siteConfig.programme,
      interestFormFields: siteConfig.interestFormFields,
      interestRegistrationOpen: isInterestRegistrationOpen(),
      interestRegistrationClosingDate: interestRegistrationClosingDate(),
    });
  });

  app.post("/api/interest-registrations", async (req, res) => {
    try {
      if (!isInterestRegistrationOpen()) {
        return res.status(403).json({ message: "Registration of interest has closed for this cohort." });
      }
      const input = insertInterestRegistrationSchema.parse(req.body);
      const row = await storage.createInterestRegistration(input);
      res.status(201).json(row);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  app.get("/api/interest-registrations", async (_req, res) => {
    try {
      const rows = await storage.getAllInterestRegistrations();
      res.json(rows);
    } catch (err) {
      throw err;
    }
  });

  return httpServer;
}
