import { z } from 'zod';
import { insertUserSchema, users } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const adminLoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const userLoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const resetPasswordSchema = z.object({
  userId: z.number(),
  newPassword: z.string().min(6),
});

export const api = {
  users: {
    create: {
      method: 'POST' as const,
      path: '/api/users',
      input: insertUserSchema,
      responses: {
        201: z.custom<typeof users.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    list: {
      method: 'GET' as const,
      path: '/api/users',
      responses: {
        200: z.array(z.custom<typeof users.$inferSelect>()),
      },
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/users/:id',
      responses: {
        200: z.object({ success: z.boolean() }),
        404: errorSchemas.notFound,
      },
    },
    resetPassword: {
      method: 'POST' as const,
      path: '/api/users/reset-password',
      input: resetPasswordSchema,
      responses: {
        200: z.object({ success: z.boolean() }),
        404: errorSchemas.notFound,
      },
    },
  },
  auth: {
    adminLogin: {
      method: 'POST' as const,
      path: '/api/auth/admin-login',
      input: adminLoginSchema,
      responses: {
        200: z.object({ success: z.boolean(), user: z.custom<typeof users.$inferSelect>() }),
        401: z.object({ message: z.string() }),
      },
    },
    userLogin: {
      method: 'POST' as const,
      path: '/api/auth/login',
      input: userLoginSchema,
      responses: {
        200: z.object({ success: z.boolean(), user: z.custom<typeof users.$inferSelect>() }),
        401: z.object({ message: z.string() }),
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
