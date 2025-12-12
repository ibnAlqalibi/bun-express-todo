import type { Request, Response } from "express";
import { db } from "../../data/db";
import { roles } from "../drizzle/schema";
import type {
  RoleCreateRequest,
  RoleUpdateRequest,
} from "../../data/types/request/roleRequest";
import { eq } from "drizzle-orm";

export const getAllRoles = async (req: Request, res: Response) => {
  try {
    const result = await db
      .select({
        name: roles.name,
        permissions: roles.permissions,
      })
      .from(roles);

    res.json({
      message: "ok",
      data: result,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "internal server error" });
  }
};

export const createRole = async (
  req: Request<{}, {}, RoleCreateRequest>,
  res: Response
) => {
  try {
    const result = await db
      .insert(roles)
      .values({
        name: req.body.name,
        permissions: req.body.permissions,
      })
      .returning();

    res.json({
      message: "ok",
      data: result[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "internal server error" });
  }
};

export const updateRole = async (
  req: Request<{ id: string }, {}, RoleUpdateRequest>,
  res: Response
) => {
  const { permissions } = req.body;
  try {
    const result = await db
      .update(roles)
      .set({ permissions })
      .where(eq(roles.id, Number(req.params.id)))
      .returning();

    res.json({
      message: "ok",
      data: result[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "internal server error" });
  }
};
