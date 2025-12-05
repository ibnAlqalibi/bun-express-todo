import type { Request, Response } from "express";
import { db } from "../../data/db";
import { aweu } from "../drizzle/schema";
import { eq } from "drizzle-orm";
import type {
  SchedulePostRequest,
  ScheduleUpdateRequest,
} from "../../data/types/request/schedule";

// /api/schedules
export const getSchedules = async (
  req: Request<{}, {}, {}, { limit: string }>,
  res: Response
) => {
  const limit = req.query.limit ? parseInt(req.query.limit, 10) : null;

  const query = db.select().from(aweu).orderBy(aweu.id);

  let data = limit ? await query.limit(limit) : await query;

  res.json({
    message: "Hello niggers!",
    data: data,
  });
};

// /api/schedules/:id
export const getScheduleById = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  const id = parseInt(req.params.id, 10);
  const data = await db.select().from(aweu).where(eq(aweu.id, id));

  if (data.length === 0) {
    return res.status(404).json({ message: "not found" });
  }

  res.status(200).json({
    message: "Hello niggers!",
    data: data[0],
  });
};

export const createNewSchedule = async (
  req: Request<{}, any, SchedulePostRequest>,
  res: Response
) => {
  try {
    const { id, title, duration } = req.body;

    const inserted = await db
      .insert(aweu)
      .values({ id, title, duration })
      .returning();

    res.status(201).json({
      message: "ok",
      data: inserted[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "internal server error" });
  }
};

export const updateScheduleById = async (
  req: Request<{ id: string }, any, ScheduleUpdateRequest>,
  res: Response
) => {
  try {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id)) {
      return res.status(400).json({ message: "invalid id" });
    }

    const updateData = req.body;

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({ message: "nothing to update" });
    }

    const updated = await db
      .update(aweu)
      .set(updateData)
      .where(eq(aweu.id, id))
      .returning();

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

export const deleteScheduleById = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id)) {
      return res.status(400).json({ message: "invalid id" });
    }

    const deleted = await db.delete(aweu).where(eq(aweu.id, id)).returning();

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
