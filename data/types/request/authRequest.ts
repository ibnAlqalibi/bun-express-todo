import type z from "zod";
import type {
  loginSchema,
  registerSchema,
} from "../../../src/validators/auth.schema";

export type RegisterRequest = z.infer<typeof registerSchema>;
export type LoginRequest = z.infer<typeof loginSchema>;
