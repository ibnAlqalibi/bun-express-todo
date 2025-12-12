import { Router } from "express";
import { authJWT } from "../middleware/authJWT";
import {
  getAllRoles,
  createRole,
  updateRole,
} from "../controllers/role.controller";
import { permission } from "../middleware/permission";
import { validate } from "../middleware/validate";
import { roleCreateSchema, roleUpdateSchema } from "../validators/role.schema";

const router = Router();

// get all
router.get("/", authJWT, permission("roles.read"), getAllRoles);

// create
router.post(
  "/",
  authJWT,
  permission("roles.create"),
  validate(roleCreateSchema),
  createRole
);

// update
router.patch(
  "/:id",
  authJWT,
  permission("roles.update"),
  validate(roleUpdateSchema),
  updateRole
);

export default router;
