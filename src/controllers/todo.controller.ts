import type { Response } from "express";
import { db } from "../../data/db";
import { todos } from "../drizzle/schema";
import { and, eq, sql } from "drizzle-orm";
import type {
  TodoCompleteSchema,
  TodoPostRequest,
  TodoUpdateRequest,
} from "../../data/types/request/todo";
import type { AuthRequest } from "../middleware/authJWT";
import { percentage } from "../utils/query";

export const getTodos = async (
  req: AuthRequest<{}, {}, {}, { limit: string }>,
  res: Response
) => {
  const limit = req.query.limit ? parseInt(req.query.limit, 10) : null;

  const query = db
    .select({
      id: todos.id,
      title: todos.title,
      completed: todos.completed,
    })
    .from(todos)
    .where(eq(todos.userId, req.user.id))
    .orderBy(todos.id);

  let data = limit ? await query.limit(limit) : await query;

  res.json({
    message: "ok",
    data: data,
  });
};

export const getTodoSummary = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user.id;

    const result = await db
      .select({
        todayPercent: percentage(
          sql`SUM(CASE WHEN DATE(${todos.createdAt}) = CURRENT_DATE AND ${todos.completed} = true THEN 1 END)`,
          sql`SUM(CASE WHEN DATE(${todos.createdAt}) = CURRENT_DATE THEN 1 END)`
        ),

        monthPercent: percentage(
          sql`
                SUM(CASE 
                  WHEN DATE_PART('year', ${todos.createdAt}) = DATE_PART('year', CURRENT_DATE)
                   AND DATE_PART('month', ${todos.createdAt}) = DATE_PART('month', CURRENT_DATE)
                   AND ${todos.completed} = true
                  THEN 1 END)
              `,
          sql`
                SUM(CASE 
                  WHEN DATE_PART('year', ${todos.createdAt}) = DATE_PART('year', CURRENT_DATE)
                   AND DATE_PART('month', ${todos.createdAt}) = DATE_PART('month', CURRENT_DATE)
                  THEN 1 END)
              `
        ),

        yearPercent: percentage(
          sql`
                SUM(CASE 
                  WHEN DATE_PART('year', ${todos.createdAt}) = DATE_PART('year', CURRENT_DATE)
                   AND ${todos.completed} = true
                  THEN 1 END)
              `,
          sql`
                SUM(CASE 
                  WHEN DATE_PART('year', ${todos.createdAt}) = DATE_PART('year', CURRENT_DATE)
                  THEN 1 END)
              `
        ),

        allPercent: percentage(
          sql`SUM(CASE WHEN ${todos.completed} = true THEN 1 END)`,
          sql`COUNT(*)`
        ),
      })
      .from(todos)
      .where(eq(todos.userId, userId));

    res.send(result[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "internal server error" });
  }
};

export const getTodoById = async (
  req: AuthRequest<{ id: string }>,
  res: Response
) => {
  const id = req.params.id;
  const data = await db
    .select({
      id: todos.id,
      title: todos.title,
      completed: todos.completed,
    })
    .from(todos)
    .where(and(eq(todos.id, id), eq(req.user.id, todos.userId)));

  if (data.length === 0) {
    return res.status(404).json({ message: "not found" });
  }

  res.status(200).json({
    message: "ok",
    data: data[0],
  });
};

export const createNewTodo = async (
  req: AuthRequest<{}, {}, TodoPostRequest>,
  res: Response
) => {
  try {
    const { title } = req.body;

    const inserted = await db
      .insert(todos)
      .values({ title, completed: false, userId: req.user.id })
      .returning({
        id: todos.id,
        title: todos.title,
        completed: todos.completed,
      });

    res.status(201).json({
      message: "ok",
      data: inserted[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "internal server error" });
  }
};

export const updateTodoById = async (
  req: AuthRequest<{ id: string }, any, TodoUpdateRequest>,
  res: Response
) => {
  try {
    const id = req.params.id;
    if (!id) {
      return res.status(400).json({ message: "invalid id" });
    }

    const updateData = req.body;

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({ message: "nothing to update" });
    }

    const updated = await db
      .update(todos)
      .set(updateData)
      .where(and(eq(todos.id, id), eq(req.user.id, todos.userId)))
      .returning({
        id: todos.id,
        title: todos.title,
        completed: todos.completed,
        userId: todos.userId,
      });

    if (updated.length === 0) {
      return res.status(404).json({ message: "not found" });
    }

    res.status(200).json({
      message: "updated",
      data: updated[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "internal server error" });
  }
};

export const completeTodoById = async (
  req: AuthRequest<{ id: string }, any, TodoCompleteSchema>,
  res: Response
) => {
  try {
    const id = req.params.id;
    if (!id) {
      return res.status(400).json({ message: "invalid id" });
    }

    const updateData = req.body;

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({ message: "nothing to update" });
    }

    const updated = await db
      .update(todos)
      .set(updateData)
      .where(and(eq(todos.id, id), eq(req.user.id, todos.userId)))
      .returning({
        id: todos.id,
        title: todos.title,
        completed: todos.completed,
        userId: todos.userId,
      });

    if (updated.length === 0) {
      return res.status(404).json({ message: "not found" });
    }

    res.status(200).json({
      message: "updated",
      data: updated[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "internal server error" });
  }
};

export const deleteTodoById = async (
  req: AuthRequest<{ id: string }>,
  res: Response
) => {
  try {
    const id = req.params.id;
    if (!id) {
      return res.status(400).json({ message: "invalid id" });
    }

    const deleted = await db
      .delete(todos)
      .where(and(eq(todos.id, id), eq(req.user.id, todos.userId)))
      .returning({
        id: todos.id,
        title: todos.title,
        completed: todos.completed,
        userId: todos.userId,
      });

    if (deleted.length === 0) {
      return res.status(404).json({ message: "not found" });
    }

    res.status(200).json({
      message: "deleted",
      data: deleted[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "internal server error" });
  }
};
