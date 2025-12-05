import type z from "zod";
import type {
  schedulePostSchema,
  scheduleUpdateSchema,
} from "../../../src/validators/schedule.schema";

// type utk request body
export type SchedulePostRequest = z.infer<typeof schedulePostSchema>;
export type ScheduleUpdateRequest = z.infer<typeof scheduleUpdateSchema>;
