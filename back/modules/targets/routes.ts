import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { TargetInput } from "./schema.js";
import { replaceTargets } from "./service.js";

const routes: FastifyPluginAsyncZod = async (app) => {
    app.put("/", { schema: { body: TargetInput } }, async (req) => replaceTargets(app, req.body));
};

export default routes;