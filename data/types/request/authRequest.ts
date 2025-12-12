import type z from "zod";
import type {
  loginSchema,
  registerSchema,
} from "../../../src/validators/auth.schema";

/**
 * @openapi
 * components:
 *  schemas:
 *   registerSchema:
 *    type: object
 *    required:
 *     - username
 *     - name
 *     - email
 *     - password
 *    properties:
 *     username:
 *      type: string
 *      default: user1name
 *     name:
 *      type: string
 *      default: user1
 *     email:
 *      type: string
 *      default: user@example.com
 *     password:
 *      type: string
 *      default: User1234
 */
export type RegisterRequest = z.infer<typeof registerSchema>;

/**
 * @openapi
 * components:
 *  schemas:
 *   loginSchema:
 *    type: object
 *    required:
 *     - email
 *     - password
 *    properties:
 *     email:
 *      type: string
 *      default: user@example.com
 *     password:
 *      type: string
 *      default: User123
 */
export type LoginRequest = z.infer<typeof loginSchema>;
