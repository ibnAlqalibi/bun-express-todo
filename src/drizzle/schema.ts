import {
  pgTable,
  serial,
  varchar,
  integer,
  uuid,
  timestamp,
} from "drizzle-orm/pg-core";

export const aweu = pgTable("aweu", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }),
  duration: integer("duration"),
});

export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),

  username: varchar("username", { length: 50 }).notNull().unique(),

  email: varchar("email", { length: 255 }).notNull().unique(),

  password: varchar("password", { length: 255 }).notNull(),

  createdAt: timestamp("created_at").defaultNow().notNull(),

  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
