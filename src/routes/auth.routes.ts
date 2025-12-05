import { Router } from "express";
import { validate } from "../middleware/validate";
import { loginSchema, registerSchema } from "../validators/auth.schema";
import { login, register } from "../controllers/auth.controller";

const router = Router();

//register
router.post("/register", validate(registerSchema), register);

//login
router.post("/login", validate(loginSchema), login);

export default router;
