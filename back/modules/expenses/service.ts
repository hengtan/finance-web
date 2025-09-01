import type { FastifyInstance } from "fastify";
import type { ExpenseInput } from "./schema.js";

export async function createExpense(app: FastifyInstance, data: ExpenseInput) {
    const created = await app.prisma.expense.create({ data });
    await app.redis.del(`budget:${data.budgetId}:spent`);
    return created;
}

export async function listByBudget(app: FastifyInstance, budgetId: string) {
    const key = `budget:${budgetId}:expenses`;
    const cached = await app.redis.get(key);
    if (cached) return JSON.parse(cached);

    const items = await app.prisma.expense.findMany({
        where: { budgetId },
        orderBy: { date: "desc" },
    });

    await app.redis.setex(key, 30, JSON.stringify(items));
    return items;
}