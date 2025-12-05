import jwt from "jsonwebtoken";

export function generateToken(payload: Record<string, unknown>) {
  return jwt.sign(payload, process.env.JWT_SECRET!, {
    expiresIn: "1D",
  });
}
