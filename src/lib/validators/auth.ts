import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2, "Name is too short").max(100),
  email: z.email("Enter a valid email"),
  phone: z.string().min(7).max(20).optional().or(z.literal("")),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export type RegisterInput = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
  email: z.email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

export type LoginInput = z.infer<typeof loginSchema>;
