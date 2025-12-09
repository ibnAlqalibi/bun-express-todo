import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface AuthRequest<P = {}, Res = any, Body = {}, Query = {}>
  extends Request<P, Res, Body, Query> {
  user?: any;
}

export function authJWT(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ message: "Unauthorized: Token required" });
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
      return res
        .status(401)
        .json({ message: "Unauthorized: Invalid token format" });
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) throw new Error("JWT_SECRET not found in env");

    // Verify token
    const decoded = jwt.verify(token, secret);

    // Simpan user ke req.user
    req.user = decoded;

    next();
  } catch (err: any) {
    console.error("JWT Error:", err);

    if (err.name === "TokenExpiredError") {
      return res.status(401).json({ message: "Token expired" });
    }

    return res.status(401).json({ message: "Invalid token" });
  }
}
