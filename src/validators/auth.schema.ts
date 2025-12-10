import { z } from "zod";

export const registerSchema = z.object({
  username: z.string().min(3).max(50),
  name: z.string().min(3).max(50),
  email: z.email().max(255),
  password: z.string().min(6).max(255),
});

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(6),
});
