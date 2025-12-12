import { z } from "zod";

export const todoCreateSchema = z.object({
  title: z.string().min(1, "title is required"),
});

export const todoUpdateSchema = z
  .object({
    title: z.string().trim().min(1, "title cannot be empty"),
  })
  .strict();

export const todoCompleteSchema = z
  .object({
    completed: z.boolean(),
  })
  .strict();
