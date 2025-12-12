import { Router } from "express";
import todo from "./todo.routes";
import auth from "./auth.routes";
import role from "./role.routes";

const router = Router();

router.use("/auth", auth);
router.use("/todo", todo);
router.use("/role", role);

export default router;
