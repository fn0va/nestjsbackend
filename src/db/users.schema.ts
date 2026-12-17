import { pgTable, integer, serial, text } from "drizzle-orm/pg-core";

export const items = pgTable('items',{
    id: serial('id').primaryKey(),
    name: text('name').notNull(),
    username: integer('username'),
    email: text('email').notNull(),
}); 


// "id": 1,
//     "name": "Leanne Graham",
//     "username": "Bret",
//     "email": "Sincere@april.biz"