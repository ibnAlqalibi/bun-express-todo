import type z from "zod";
import type {
  todoCompleteSchema,
  todoCreateSchema,
  todoUpdateSchema,
} from "../../../src/validators/todo.schema";

// type utk request body

/**
 * @openapi
 * components:
 *  schemas:
 *   todoCreateSchema:
 *    type: object
 *    required:
 *     - title
 *    properties:
 *     title:
 *      type: string
 *      default: Uneasy Hearts Weigh the Most
 */
export type TodoCreateRequest = z.infer<typeof todoCreateSchema>;

/**
 * @openapi
 * components:
 *  schemas:
 *   todoUpdateSchema:
 *    type: object
 *    required:
 *     - title
 *    properties:
 *     title:
 *      type: string
 *      default: Strawberry's daughter
 */
export type TodoUpdateRequest = z.infer<typeof todoUpdateSchema>;

/**
 * @openapi
 * components:
 *  schemas:
 *   todoCompleteSchema:
 *    type: object
 *    required:
 *     - completed
 *    properties:
 *     completed:
 *      type: boolean
 *      default: true
 */
export type TodoCompleteSchema = z.infer<typeof todoCompleteSchema>;
