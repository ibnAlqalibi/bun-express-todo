import type { Response, NextFunction, Request } from "express";

export const permission =
  (permissions: string | Array<string>) =>
  (req: Request, res: Response, next: NextFunction) => {
    try {
      const userPermissions = req.user.permissions;

      if (userPermissions.includes("*")) return next();

      if (
        typeof permissions === "string" &&
        userPermissions.includes(permissions)
      ) {
        return next();
      }

      if (permissions instanceof Array) {
        const allowed = permissions.every((perm) => {
          return userPermissions.includes(perm);
        });

        if (allowed) return next();
      }

      return res.status(401).json({
        message: "no permission access",
      });
    } catch (err) {
      next(err);
    }
  };
