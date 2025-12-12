/**
 * @openapi
 * components:
 *  schemas:
 *   registerResponse:
 *    type: object
 *    properties:
 *     message:
 *      type: string
 *     data:
 *      type: object
 *      properties:
 *       username:
 *        type: string
 *       email:
 *        type: string
 */
export interface ErrorRegisterResponse {
  field: string;
  message: string;
}

export interface RegisterResponse {
  field?: string;
  message: string;
  data?:
    | {
        username: string;
        email: string;
      }
    | ErrorRegisterResponse[];
}

export interface UserResponse {
  id: string;
  username: string;
  email: string;
  permissions: Array<string>;
}

/**
 * @openapi
 * components:
 *  schemas:
 *   loginResponse:
 *    type: object
 *    properties:
 *     message:
 *      type: string
 *     data:
 *      type: object
 *      properties:
 *       token:
 *        type: string
 *       user:
 *        type: object
 *        properties:
 *         id:
 *          type: string
 *         username:
 *          type: string
 *         email:
 *          type: string
 */
export interface LoginResponse {
  message: string;
  data?: {
    token: string;
    user: {
      id: string;
      username: string;
      email: string;
    };
  };
}
