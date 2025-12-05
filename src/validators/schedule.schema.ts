import { z } from "zod";

export const schedulePostSchema = z.object({
  id: z.number().optional(),
  title: z.string().min(1, "title is required"),
  duration: z.coerce.number().min(1, "duration must be a positive number"),
});

export const scheduleUpdateSchema = z
  .object({
    title: z.string().trim().min(1, "title cannot be empty").optional(),
    duration: z.coerce.number().min(1).optional(),
  })
  .strict();
