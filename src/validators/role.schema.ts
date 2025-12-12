import z from "zod";

export const roleCreateSchema = z.object({
  name: z.string().min(1, "name is required"),
  permissions: z
    .array(z.string())
    .min(1, "must contain minumum of one permission"),
});

export const roleUpdateSchema = z
  .object({
    name: z.string().optional(),
    permissions: z.array(z.string()).optional(),
  })
  .strict();
