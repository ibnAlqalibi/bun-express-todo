import type { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  _next: NextFunction
) => {
  if (err instanceof ZodError) {
    return res.status(400).json({
      msg: err.message,
      errors: err.flatten().fieldErrors,
    });
  }

  return res.status(500).json({
    message: "internal server error",
  });
};
