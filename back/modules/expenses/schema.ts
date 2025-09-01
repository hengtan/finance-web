import { z } from "zod";

export const ExpenseInput = z.object({
    userId: z.string().cuid(),
    budgetId: z.string().cuid(),
    category: z.string().min(1),
    name: z.string().min(1),
    amount: z.number().int().positive(), // cents
    date: z.string().datetime(),
    note: z.string().optional(),
});

export type ExpenseInput = z.infer<typeof ExpenseInput>;