import { pgTable, integer, serial, text, timestamp } from "drizzle-orm/pg-core";

export const items = pgTable('items',{
    id: serial('id').primaryKey(),
    title: text('title').notNull(),
    price: integer('price').notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
}); 