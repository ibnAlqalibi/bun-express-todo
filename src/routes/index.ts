import { Router } from "express";
// import schedule from "./schedule.routes";
import auth from "./auth.routes";

const router = Router();

router.use("/auth", auth);
// router.use("/schedule", schedule);

export default router;
