import { Router } from "express";
import todo from "./todo.routes";
import auth from "./auth.routes";
import role from "./role.routes";
import user from "./user.routes";

const router = Router();

router.use("/auth", auth);
router.use("/todo", todo);
router.use("/role", role);
router.use("/user", user);

export default router;
