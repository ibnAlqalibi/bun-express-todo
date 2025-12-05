import type { Request, Response, NextFunction } from "express";

export const logger = (req: Request, res: Response, next: NextFunction) => {
  const start = Date.now();

  // Log setelah response selesai
  res.on("finish", () => {
    const ms = Date.now() - start;
    const status = res.statusCode;

    console.log(
      `[${new Date().toISOString()}] ${req.method} ${
        req.originalUrl
      } → ${status} (${ms}ms)`
    );
  });

  next();
};
