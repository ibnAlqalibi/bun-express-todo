import { SQL, sql } from "drizzle-orm";

export const percentage = (
  completed: SQL<number>,
  total: SQL<number>
) => sql<string>`
      COALESCE(
        ROUND(
          (${completed}::numeric / NULLIF(${total}, 0)) * 100
        , 0)
      , 0)::text || '%'
    `;
