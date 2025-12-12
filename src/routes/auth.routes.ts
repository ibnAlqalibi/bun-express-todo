import { Router } from "express";
import { validate } from "../middleware/validate";
import { loginSchema, registerSchema } from "../validators/auth.schema";
import { login, register } from "../controllers/auth.controller";

const router = Router();

//register

/**
 * @openapi
 * /api/auth/register:
 *  post:
 *   tags:
 *    - Auth
 *   summary: User registration
 *   requestBody:
 *    required: true
 *    content:
 *     application/json:
 *      schema:
 *       $ref: '#/components/schemas/registerSchema'
 *   responses:
 *    200:
 *     description: Success
 *     content:
 *      application/json:
 *       schema:
 *        $ref: '#/components/schemas/registerResponse'
 *    409:
 *     description: Conflict
 *    400:
 *     description: Bad request
 */
router.post("/register", validate(registerSchema), register);

//login
/**
 * @openapi
 * /api/auth/login:
 *  post:
 *   tags:
 *    - Auth
 *   summary: User login
 *   requestBody:
 *    required: true
 *    content:
 *     application/json:
 *      schema:
 *       $ref: '#/components/schemas/loginSchema'
 *   responses:
 *    200:
 *     description: Success
 *     content:
 *      application/json:
 *       schema:
 *        $ref: '#/components/schemas/loginResponse'
 *    409:
 *     description: Conflict
 *    400:
 *     description: Bad request
 */
router.post("/login", validate(loginSchema), login);

export default router;
