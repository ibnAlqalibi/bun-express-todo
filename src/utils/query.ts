import { sql } from "drizzle-orm";

export const percentage = (completed: any, total: any) => sql<string>`
      COALESCE(
        ROUND(
          (${completed}::numeric / NULLIF(${total}, 0)) * 100
        , 0)
      , 0)::text || '%'
    `;
