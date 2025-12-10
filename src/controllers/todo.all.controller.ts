import type { Request, Response } from "express";
import { db } from "../../data/db";
import { todos, users } from "../drizzle/schema";
import { eq, sql } from "drizzle-orm";
import { percentage } from "../utils/query";

export const getAllTodoSummary = async (req: Request, res: Response) => {
  try {
    const result = await db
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

    res.send(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "internal server error" });
  }
};
