import { z } from "zod";

export const BudgetUpsert = z.object({
    userId: z.string().cuid(),
    month: z.number().int().min(1).max(12),
    year: z.number().int().min(2000).max(2100),
    income: z.number().int().min(0),
});
export type BudgetUpsert = z.infer<typeof BudgetUpsert>;