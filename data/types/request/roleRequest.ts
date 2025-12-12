import type z from "zod";
import type {
  roleCreateSchema,
  roleUpdateSchema,
} from "../../../src/validators/role.schema";

export type RoleCreateRequest = z.infer<typeof roleCreateSchema>;
export type RoleUpdateRequest = z.infer<typeof roleUpdateSchema>;
