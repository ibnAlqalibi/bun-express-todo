/**
 * @openapi
 * components:
 *  schemas:
 *   userProfileResponse:
 *    type: object
 *    properties:
 *     message:
 *      type: string
 *     data:
 *      type: object
 *      properties:
 *       id:
 *        type: string
 *       username:
 *        type: string
 *       name:
 *        type: string
 *       email:
 *        type: string
 *       permissions:
 *        type: array
 *        items:
 *         type: string
 */
export interface UserProfileResponse {
  message: string;
  data?: {
    id: string;
    username: string;
    name: string;
    email: string;
    permissions: string[];
  };
}
