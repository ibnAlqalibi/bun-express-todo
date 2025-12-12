/**
 * @openapi
 * components:
 *  schemas:
 *   getTodoResponse:
 *    type: object
 *    properties:
 *     message:
 *      type: string
 *     data:
 *      type: object
 *      properties:
 *       id:
 *        type: string
 *       title:
 *        type: string
 *       completed:
 *        type: boolean
 */
export interface GetTodosResponse {
  message: string;
  data: {
    id: string;
    title: string;
    completed: boolean;
  };
}

/**
 * @openapi
 * components:
 *  schemas:
 *   getTodosSummaryResponse:
 *    type: object
 *    properties:
 *     todayPercent:
 *      type: string
 *     monthPercent:
 *      type: string
 *     yearPercent:
 *      type: string
 *     allPercent:
 *      type: string
 */
export interface GetTodosSummaryResponse {
  todayPercent: string;
  monthPercent: string;
  yearPercent: string;
  allPercent: string;
}
