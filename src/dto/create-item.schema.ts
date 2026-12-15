import z from "zod";

export const CreateItemSchema = z.object({
    title: z.string().min(3, 'Название должно быть от 3х символов'),
    price: z.number().positive('Цена должна быть положительна'),
    tags: z.array(z.string()).optional()
});

export type CreateItemDto = z.infer<typeof CreateItemSchema>;