import type { Request, Response } from "express";
import { db } from "../../data/db";
import { todos } from "../drizzle/schema";
import { and, eq, sql } from "drizzle-orm";
import type {
  TodoCompleteSchema,
  TodoCreateRequest,
  TodoUpdateRequest,
} from "../../data/types/request/todoRequest";
import { percentage } from "../utils/query";

export const getTodos = async (
  req: Request<{}, {}, {}, { size: string; page: string }>,
  res: Response
) => {
  const size =
    req.query.size && parseInt(req.query.size, 10) <= 50
      ? parseInt(req.query.size, 10)
      : req.query.size && parseInt(req.query.size, 10) > 50
      ? 50
      : 10;

  const page = req.query.page ? parseInt(req.query.page, 10) : 1;

  const query = db
    .select({
      id: todos.id,
      title: todos.title,
      completed: todos.completed,
    })
    .from(todos)
    .where(eq(todos.userId, req.user!.id))
    .orderBy(todos.id);

  let data;
  if (size) {
    if (page) {
      data = await query.limit(size).offset((page - 1) * size);
    } else {
      data = await query.limit(size);
    }
  } else {
    data = await query;
  }

  res.json({
    message: "ok",
    pagination: {
      page,
      size,
    },
    data,
  });
};

export const getTodoSummary = async (req: Request, res: Response) => {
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
  req: Request<{ id: string }>,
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
    .where(and(eq(todos.id, id), eq(todos.userId, req.user.id)));

  if (data.length === 0) {
    return res.status(404).json({ message: "not found" });
  }

  res.status(200).json({
    message: "ok",
    data: data[0],
  });
};

export const createNewTodo = async (
  req: Request<{}, {}, TodoCreateRequest>,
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
  req: Request<{ id: string }, any, TodoUpdateRequest>,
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
      .where(and(eq(todos.id, id), eq(todos.userId, req.user.id)))
      .returning({
        id: todos.id,
        title: todos.title,
        completed: todos.completed,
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
  req: Request<{ id: string }, any, TodoCompleteSchema>,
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
      .where(and(eq(todos.id, id), eq(todos.userId, req.user.id)))
      .returning({
        id: todos.id,
        title: todos.title,
        completed: todos.completed,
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
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const id = req.params.id;
    if (!id) {
      return res.status(400).json({ message: "invalid id" });
    }

    const deleted = await db
      .delete(todos)
      .where(and(eq(todos.id, id), eq(todos.userId, req.user.id)))
      .returning({
        id: todos.id,
        title: todos.title,
        completed: todos.completed,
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
