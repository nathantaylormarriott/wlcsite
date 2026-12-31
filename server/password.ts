import bcrypt from "bcryptjs";
import { timingSafeEqual } from "crypto";

const BCRYPT_PREFIXES = ["$2a$", "$2b$", "$2y$"];

export function isPasswordHashed(stored: string): boolean {
  return BCRYPT_PREFIXES.some((prefix) => stored.startsWith(prefix));
}

export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, 12);
}

export async function verifyPassword(stored: string, plain: string): Promise<boolean> {
  if (isPasswordHashed(stored)) {
    return bcrypt.compare(plain, stored);
  }
  const a = Buffer.from(stored);
  const b = Buffer.from(plain);
  if (a.length !== b.length) {
    return false;
  }
  return timingSafeEqual(a, b);
}