import { db } from "./db";
import { users, todos } from "../src/drizzle/schema";
import { faker } from "@faker-js/faker";

function chunkArray<T>(array: T[], size: number): T[][] {
  const result: T[][] = [];
  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size));
  }
  return result;
}

async function runSeed() {
  console.time("Seed completed in");

  // --------------------------
  // 1. Generate user dummy
  // --------------------------
  const userCount = 1000;
  const userList = [];

  for (let i = 0; i < userCount; i++) {
    userList.push({
      username: faker.internet.username() + "_" + i,
      name: "ibnu",
      email: faker.internet.email(),
      password: faker.internet.password(),
      roleId: 1,
    });
  }

  console.log("Inserting users...");

  const userChunks = chunkArray(userList, 500);

  const createdUsers: { id: string }[] = [];

  for (const group of userChunks) {
    const result = await db
      .insert(users)
      .values(group)
      .returning({ id: users.id });

    createdUsers.push(...result);
  }

  console.log(`Inserted ${createdUsers.length} users.`);

  // --------------------------
  // 2. Generate todos dummy
  // --------------------------
  const todoCount = 10000;
  const todoList = [];

  for (let i = 0; i < todoCount; i++) {
    const randomUser =
      createdUsers[Math.floor(Math.random() * createdUsers.length)]!;

    todoList.push({
      title: faker.lorem.sentence(),
      completed: faker.datatype.boolean(),
      userId: randomUser?.id,
      createdAt: faker.date.between({ from: "2024-01-01", to: "2025-12-31" }),
      updatedAt: new Date(),
    });
  }

  console.log("Inserting todos...");

  const todoChunks = chunkArray(todoList, 500);

  for (const group of todoChunks) {
    await db.insert(todos).values(group);
  }

  console.log(`Inserted ${todoCount} todos.`);

  console.timeEnd("Seed completed in");
  process.exit(0);
}

runSeed().catch((err) => {
  console.error(err);
  process.exit(1);
});
