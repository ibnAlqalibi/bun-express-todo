import { Router } from "express";
import {
  todoCompleteSchema,
  todoPostSchema,
  todoUpdateSchema,
} from "../validators/todo.schema";
import { validate } from "../middleware/validate";
import {
  createNewTodo,
  deleteTodoById,
  getTodoById,
  getTodos,
  getTodoSummary,
  updateTodoById,
} from "../controllers/todo.controller";
import { authJWT } from "../middleware/authJWT";
import { getAllTodoSummary } from "../controllers/todo.all.controller";
import { permission } from "../middleware/permission";

const router = Router();

// get
router.get("/", authJWT, getTodos);

router.get(
  "/summary/all",
  authJWT,
  permission(["todo.read.all"]),
  getAllTodoSummary
);

router.get("/summary", authJWT, getTodoSummary);

router.get("/:id", authJWT, getTodoById);

//insert
router.post("/", authJWT, validate(todoPostSchema), createNewTodo);

//update
router.patch("/:id", authJWT, validate(todoUpdateSchema), updateTodoById);

router.patch(
  "/:id/complete",
  authJWT,
  validate(todoCompleteSchema),
  updateTodoById
);

// delete
router.delete("/:id", authJWT, deleteTodoById);

export default router;
