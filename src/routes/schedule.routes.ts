import { Router } from "express";
import {
  schedulePostSchema,
  scheduleUpdateSchema,
} from "../validators/schedule.schema";
import { validate } from "../middleware/validate";
import {
  createNewSchedule,
  deleteScheduleById,
  getScheduleById,
  getSchedules,
  updateScheduleById,
} from "../controllers/schedule.controller";
import { authJWT } from "../middleware/authJWT";

const router = Router();

// get
router.get("/", authJWT, getSchedules);

router.get("/:id", getScheduleById);

//insert
router.post("/", validate(schedulePostSchema), createNewSchedule);

//update
router.patch("/:id", validate(scheduleUpdateSchema), updateScheduleById);

// delete
router.delete("/:id", deleteScheduleById);

export default router;
