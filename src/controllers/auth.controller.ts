import type { Request, Response } from "express";
import { db } from "../../data/db";
import { roles, users } from "../drizzle/schema";
import { eq, or } from "drizzle-orm";
import { generateToken } from "../utils/jwt";
import type {
  LoginRequest,
  RegisterRequest,
} from "../../data/types/request/authRequest";
import type {
  ErrorRegisterResponse,
  LoginResponse,
  RegisterResponse,
} from "../../data/types/response/authResponse";

export const register = async (
  req: Request<{}, {}, RegisterRequest>,
  res: Response<RegisterResponse>
) => {
  const { name, username, email, password } = req.body;

  try {
    const existing = await db
      .select({
        username: users.username,
        email: users.email,
      })
      .from(users)
      .where(or(eq(users.email, email), eq(users.username, username)));

    if (existing.length > 0) {
      let existErrorRes = {
        message: "Error",
        data: [] as ErrorRegisterResponse[],
      };

      if (existing.find((user) => user.username === username)) {
        existErrorRes.data.push({
          field: "Username",
          message: "Username sudah digunakan",
        });
      }

      if (existing.find((user) => user.email === email)) {
        existErrorRes.data.push({
          field: "Email",
          message: "Email sudah digunakan",
        });
      }
      return res.status(400).json(existErrorRes);
    }

    const hashed = await Bun.password.hash(password, { algorithm: "bcrypt" });

    const newUser = await db
      .insert(users)
      .values({
        name,
        username,
        email,
        password: hashed,
      })
      .returning({
        username: users.username,
        email: users.email,
      });

    return res.status(201).json({
      message: "Register berhasil",
      data: newUser[0],
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

export const login = async (
  req: Request<{}, {}, LoginRequest>,
  res: Response<LoginResponse>
) => {
  const { email, password } = req.body;

  try {
    const getUser = await db
      .select({
        id: users.id,
        username: users.username,
        password: users.password,
        email: users.email,
        permissions: roles.permissions,
      })
      .from(users)
      .innerJoin(roles, eq(roles.id, users.roleId))
      .where(eq(users.email, email));

    const user = getUser[0];
    if (!user) {
      return res.status(401).json({ message: "Email salah / tidak ditemukan" });
    }

    const match = await Bun.password.verify(password, user.password);
    if (!match) {
      return res.status(401).json({ message: "Password salah" });
    }

    // generate token
    const token = generateToken({
      id: user.id,
      username: user.username,
      email: user.email,
      permissions: user.permissions,
    });

    return res.json({
      message: "Login berhasil",
      data: {
        token: token,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
        },
      },
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};
