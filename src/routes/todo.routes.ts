import { Router } from "express";
import {
  todoCompleteSchema,
  todoCreateSchema,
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

/**
 * @openapi
 * /api/todo:
 *  get:
 *   tags:
 *    - Todo
 *   summary: See all Todo List of logged in user
 *   parameters:
 *    - in: query
 *      name: size
 *      schema:
 *       type: integer
 *       default: 10
 *      description: Number of items per page
 *    - in: query
 *      name: page
 *      schema:
 *       type: integer
 *       default: 1
 *      description: Page number for pagination
 *   responses:
 *    200:
 *     description: Success
 *     content:
 *      application/json:
 *       schema:
 *        $ref: '#/components/schemas/getTodoResponse'
 *    401:
 *     description: Unauthorized
 */
router.get("/", authJWT, getTodos);

/**
 * @openapi
 * /api/todo/summary/all:
 *  get:
 *   tags:
 *    - Todo All (Admin)
 *   summary: See all Todo List summary of all user
 *   parameters:
 *    - in: query
 *      name: size
 *      schema:
 *       type: integer
 *       default: 10
 *      description: Number of items per page
 *    - in: query
 *      name: page
 *      schema:
 *       type: integer
 *       default: 1
 *      description: Page number for pagination
 *   responses:
 *    200:
 *     description: Success
 *     content:
 *      application/json:
 *       schema:
 *        $ref: '#/components/schemas/getTodosSummaryResponse'
 *    401:
 *     description: Unauthorized
 */
router.get(
  "/summary/all",
  authJWT,
  permission(["todos.all.read"]),
  getAllTodoSummary
);

/**
 * @openapi
 * /api/todo/summary:
 *  get:
 *   tags:
 *    - Todo
 *   summary: See all Todo List summary of all user
 *   responses:
 *    200:
 *     description: Success
 *     content:
 *      application/json:
 *       schema:
 *        $ref: '#/components/schemas/getTodosSummaryResponse'
 *    401:
 *     description: Unauthorized
 */
router.get("/summary", authJWT, permission("todos.read"), getTodoSummary);

/**
 * @openapi
 * /api/todo/{id}:
 *  get:
 *   tags:
 *    - Todo
 *   summary: Get a specific todo by ID
 *   parameters:
 *    - in: path
 *      name: id
 *      required: true
 *      schema:
 *       type: string
 *      description: The todo ID
 *   responses:
 *    200:
 *     description: Success
 *     content:
 *      application/json:
 *       schema:
 *        $ref: '#/components/schemas/getTodoResponse'
 *    401:
 *     description: Unauthorized
 *    500:
 *     description: Internal Server Error
 */
router.get("/:id", authJWT, permission("todos.read"), getTodoById);

/**
 * @openapi
 * /api/todo:
 *  post:
 *   tags:
 *    - Todo
 *   summary: Create new todo
 *   requestBody:
 *    required: true
 *    content:
 *     application/json:
 *      schema:
 *       $ref: '#/components/schemas/todoCreateSchema'
 *   responses:
 *    201:
 *     description: Created
 *     content:
 *      application/json:
 *       schema:
 *        $ref: '#/components/schemas/getTodoResponse'
 *    500:
 *         description: Internal Server Error
 */
router.post(
  "/",
  authJWT,
  permission("todos.create"),
  validate(todoCreateSchema),
  createNewTodo
);

/**
 * @openapi
 * /api/todo/{id}:
 *   patch:
 *     tags:
 *       - Todo
 *     summary: Update the todo title
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The todo ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/todoUpdateSchema'
 *     responses:
 *       200:
 *         description: Created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/getTodoResponse'
 *       500:
 *         description: Internal Server Error
 */
router.patch(
  "/:id",
  authJWT,
  permission("todos.update"),
  validate(todoUpdateSchema),
  updateTodoById
);

/**
 * @openapi
 * /api/todo/{id}/complete:
 *   patch:
 *     tags:
 *       - Todo
 *     summary: Set the completion status of one todo
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The todo ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/todoCompleteSchema'
 *     responses:
 *       200:
 *         description: Updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/getTodoResponse'
 *       500:
 *         description: Internal Server Error
 */
router.patch(
  "/:id/complete",
  authJWT,
  permission("todos.complete"),
  validate(todoCompleteSchema),
  updateTodoById
);

/**
 * @openapi
 * /api/todo/{id}:
 *   delete:
 *     tags:
 *       - Todo
 *     summary: Delete todo of logged in user by id
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The todo ID
 *     responses:
 *       200:
 *         description: Deleted
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/getTodoResponse'
 *       500:
 *         description: Internal Server Error
 */
router.delete("/:id", authJWT, permission("todos.delete"), deleteTodoById);

export default router;
