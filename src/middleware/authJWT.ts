import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import type { UserResponse } from "../../data/types/response/authResponse";

export function authJWT(req: Request, res: Response, next: NextFunction) {
  const token = extractToken(req);

  if (!token) {
    return res.status(401).json({ message: "Unauthorized: Token required" });
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET not configured");
  }

  try {
    const decoded = jwt.verify(token, secret) as UserResponse;
    req.user = decoded;
    return next();
  } catch (error: any) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({ message: "Token expired" });
    }

    return res.status(401).json({ message: "Invalid token" });
  }
}

function extractToken(req: Request): string | null {
  const auth = req.headers.authorization;
  if (!auth) return null;

  const [scheme, token] = auth.split(" ");

  if (scheme !== "Bearer" || !token) return null;

  return token;
}
