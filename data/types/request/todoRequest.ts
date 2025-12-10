import type z from "zod";
import type {
  todoCompleteSchema,
  todoPostSchema,
  todoUpdateSchema,
} from "../../../src/validators/todo.schema";

// type utk request body
export type TodoPostRequest = z.infer<typeof todoPostSchema>;
export type TodoUpdateRequest = z.infer<typeof todoUpdateSchema>;
export type TodoCompleteSchema = z.infer<typeof todoCompleteSchema>;
