import { Router } from "express";
import { userProfile } from "../controllers/user.controller";
import { authJWT } from "../middleware/authJWT";

const router = Router();

/**
 * @openapi
 * /api/user/profile:
 *  get:
 *   tags:
 *    - User
 *   summary: User Profile
 *   responses:
 *    200:
 *     description: Success
 *     content:
 *      application/json:
 *       schema:
 *        $ref: '#/components/schemas/userProfileResponse'
 *    400:
 *     description: Bad request
 */
router.get("/profile", authJWT, userProfile);

export default router;
