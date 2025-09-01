// src/server.ts
import "dotenv/config";
import Fastify from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";

import security from "./plugins/security.js";
import swagger from "./plugins/swagger.js";
import prisma from "./plugins/prisma.js";
import mongo from "./plugins/mongo.js";
import redis from "./plugins/redis.js";

import expensesRoutes from "./modules/expenses/routes.js";
import budgetsRoutes from "./modules/budgets/routes.js";
import targetsRoutes from "./modules/targets/routes.js";

const app = Fastify({ logger: true }).withTypeProvider<ZodTypeProvider>();

await app.register(security);
await app.register(swagger);
await app.register(prisma);
await app.register(mongo);
await app.register(redis);

app.get("/health", async () => ({ ok: true }));

await app.register(expensesRoutes, { prefix: "/v1/expenses" });
await app.register(budgetsRoutes, { prefix: "/v1/budgets" });
await app.register(targetsRoutes, { prefix: "/v1/targets" });

const port = Number(process.env.PORT || 4000);
await app
    .listen({ host: "0.0.0.0", port })
    .catch((err) => {
        app.log.error(err);
        process.exit(1);
    });