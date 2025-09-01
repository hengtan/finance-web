import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { z } from "zod";
import { BudgetUpsert } from "./schema.js";
import { upsertBudget } from "./service.js";

const routes: FastifyPluginAsyncZod = async (app) => {
    app.put("/", { schema: { body: BudgetUpsert } }, async (req) => upsertBudget(app, req.body));

    app.get(
        "/:userId/:year/:month",
        {
            schema: {
                params: z.object({
                    userId: z.string().cuid(),
                    year: z.coerce.number().int(),
                    month: z.coerce.number().int(),
                }),
            },
        },
        async (req) =>
            app.prisma.budget.findUnique({
                where: {
                    userId_month_year: {
                        userId: req.params.userId,
                        year: req.params.year,
                        month: req.params.month,
                    },
                },
                include: { targets: true },
            })
    );
};

export default routes;