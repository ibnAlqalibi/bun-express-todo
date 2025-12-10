import type { UserResponse } from "./response/authResponse";

declare global {
  namespace Express {
    interface Request {
      user: UserResponse;
    }
  }
}
