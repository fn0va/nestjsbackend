import { pgTable, integer, serial, text, timestamp } from "drizzle-orm/pg-core";

export const users = pgTable('items',{
    id: serial('id').primaryKey(),
    name: text('name').notNull(),
    username: integer('username'),
    email: text('email').notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull()
}); 


// "id": 1,
//     "name": "Leanne Graham",
//     "username": "Bret",
//     "email": "Sincere@april.biz"