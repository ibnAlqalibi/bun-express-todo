import type { Request, Response } from "express";
import { db } from "../../data/db";
import { todos, users } from "../drizzle/schema";
import { eq, sql } from "drizzle-orm";
import { percentage } from "../utils/query";

export const getAllTodoSummary = async (
  req: Request<{}, {}, {}, { size: string; page: string }>,
  res: Response
) => {
  try {
    const size =
      req.query.size && parseInt(req.query.size, 10) <= 50
        ? parseInt(req.query.size, 10)
        : req.query.size && parseInt(req.query.size, 10) > 50
        ? 50
        : 10;

    const page = req.query.page ? parseInt(req.query.page, 10) : 1;

    const query = db
      .select({
        name: users.name,
        username: users.username,
        email: users.email,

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
          sql`COUNT(${todos.id})`
        ),
      })
      .from(users)
      .leftJoin(todos, eq(users.id, todos.userId))
      .groupBy(users.id, users.username);

    let data;
    data = await query.limit(size).offset((page - 1) * size);

    res.send({
      message: "ok",
      pagination: {
        size,
        page,
      },
      data,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "internal server error" });
  }
};
