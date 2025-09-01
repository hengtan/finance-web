import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { z } from "zod";
import { ExpenseInput } from "./schema.js";
import { createExpense, listByBudget } from "./service.js";

const routes: FastifyPluginAsyncZod = async (app) => {
    app.post(
        "/",
        { schema: { body: ExpenseInput, response: { 201: z.any() } } },
        async (req, reply) => {
            const exp = await createExpense(app, req.body);
            reply.code(201).send(exp);
        }
    );

    app.get(
        "/by-budget/:budgetId",
        { schema: { params: z.object({ budgetId: z.string().cuid() }) } },
        async (req) => listByBudget(app, req.params.budgetId)
    );
};

export default routes;