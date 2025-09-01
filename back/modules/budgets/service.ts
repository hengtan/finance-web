import type { FastifyInstance } from "fastify";
import type { BudgetUpsert } from "./schema.js";

export async function upsertBudget(app: FastifyInstance, data: BudgetUpsert) {
    return app.prisma.budget.upsert({
        where: { userId_month_year: { userId: data.userId, month: data.month, year: data.year } },
        update: { income: data.income },
        create: data,
    });
}