import type { FastifyInstance } from "fastify";
import type { z } from "zod";
import { TargetInput } from "./schema.js";

export async function replaceTargets(app: FastifyInstance, data: z.infer<typeof TargetInput>) {
    await app.prisma.$transaction(async (tx) => {
        await tx.target.deleteMany({ where: { budgetId: data.budgetId } });
        await tx.target.createMany({
            data: data.items.map((x) => ({ ...x, budgetId: data.budgetId })),
        });
    });
    await app.redis.del(`budget:${data.budgetId}:targets`);
    return { ok: true };
}