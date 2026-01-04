import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api, adminLoginSchema, userLoginSchema, resetPasswordSchema } from "@shared/routes";
import { z } from "zod";

const ADMIN_CREDENTIALS = [
  { email: "tiffany@saathihouse.org", password: "Saathihousewlc2026" },
  { email: "ritambsemedo@gmail.com", password: "Saathihousewlc2026" },
  { email: "nathantaylormarriott@gmail.com", password: "Saathihousewlc2026" },
  { email: "info@saathihouse.org", password: "Saathihousewlc2026" },
  { email: "admin@womenleadingchange.co.uk", password: "Saathihousewlc2026" },
  { email: "support@womenleadingchange.co.uk", password: "Saathihousewlc2026" },
];

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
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
            email: adminMatch.email, 
            password: "", 
            role: "admin" as const,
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
      const input = userLoginSchema.parse(req.body);
      const user = await storage.getUserByEmail(input.email);
      
      if (!user) {
        return res.status(401).json({ message: "Invalid email or password" });
      }
      
      if (user.password !== input.password) {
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
      const input = api.users.create.input.parse(req.body);
      const existingUser = await storage.getUserByEmail(input.email);
      if (existingUser) {
        return res.status(400).json({ message: "User already exists" });
      }
      const user = await storage.createUser(input);
      res.status(201).json({ ...user, password: "" });
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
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
      const user = await storage.updateUserPassword(input.userId, input.newPassword);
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

  return httpServer;
}
