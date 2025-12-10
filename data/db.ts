import { withReplicas } from "drizzle-orm/pg-core";
import { drizzle } from "drizzle-orm/node-postgres";
import { Client } from "pg";

// Helper: wrap Client to log raw SQL
function createLoggedClient(connectionString: string) {
  const client = new Client({ connectionString });

  const originalQuery = client.query.bind(client);

  // Override untuk logging
  client.query = ((text: any, params: any) => {
    console.log(
      `\n==== SQL EXECUTED ====\n${text}\nPARAMS:`,
      params,
      "\n======================\n"
    );
    return originalQuery(text, params);
  }) as any;

  return client;
}

const writeClient = createLoggedClient(process.env.DATABASE_URL!);
const readClient = createLoggedClient(process.env.DATABASE_READ_URL!);

await writeClient.connect();
await readClient.connect();

const primary = drizzle(writeClient, { logger: true });
const read = drizzle(readClient, { logger: true });

export const db = withReplicas(primary, [read]);
