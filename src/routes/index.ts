import { Router } from "express";
import todo from "./todo.routes";
import auth from "./auth.routes";

const router = Router();

router.use("/auth", auth);
router.use("/todo", todo);

export default router;
