import { withReplicas } from "drizzle-orm/pg-core";
import { drizzle } from "drizzle-orm/node-postgres";
import { Client } from "pg";

const writeClient = new Client({
  connectionString: process.env.DATABASE_URL,
});

const readClient = new Client({
  connectionString: process.env.DATABASE_READ_URL,
});

await writeClient.connect();
await readClient.connect();

const primary = drizzle(writeClient);
const read = drizzle(readClient);

export const db = withReplicas(primary, [read]);
