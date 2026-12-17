import z from "zod";

export const CreateItemSchema = z.object({
    name: z.string().min(2, 'Имя должно быть от 2х символов'),
    username: z.string().min(2, 'Никнейм должен быть от 2х символов'),
    email: z.email()
});

export type CreateItemDto = z.infer<typeof CreateItemSchema>;


// d: serial('id').primaryKey(),
//     name: text('name').notNull(),
//     username: integer('username'),
//     email: text('email').notNull(),