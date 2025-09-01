import { z } from "zod";

export const TargetInput = z.object({
    budgetId: z.string().cuid(),
    items: z.array(
        z.object({
            category: z.string().min(1),
            percent: z.number().int().min(0).max(100),
        })
    ),
}).refine((v) => v.items.reduce((s, i) => s + i.percent, 0) === 100, {
    message: "Sum of all targets must be 100%",
    path: ["items"],
});