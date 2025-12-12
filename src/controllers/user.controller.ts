import type { Request, Response } from "express";
import { db } from "../../data/db";
import { roles, users } from "../drizzle/schema";
import { eq } from "drizzle-orm";
import type { UserProfileResponse } from "../../data/types/response/userResponse";

export const userProfile = async (
  req: Request,
  res: Response<UserProfileResponse>
) => {
  try {
    const getUser = await db
      .select({
        id: users.id,
        username: users.username,
        name: users.name,
        email: users.email,
        permissions: roles.permissions,
      })
      .from(users)
      .innerJoin(roles, eq(roles.id, users.roleId))
      .where(eq(users.id, req.user.id));

    const user = getUser[0];
    if (!user) {
      return res.status(401).json({ message: "User tidak ditemukan" });
    }

    return res.json({
      message: "ok",
      data: {
        id: user.id,
        username: user.username,
        name: user.name,
        email: user.email,
        permissions: user.permissions as string[],
      },
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};
