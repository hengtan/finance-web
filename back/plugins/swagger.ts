import fp from "fastify-plugin";
import Swagger from "@fastify/swagger";
import SwaggerUI from "@fastify/swagger-ui";

export default fp(async (app) => {
    await app.register(Swagger, {
        openapi: {
            info: { title: "Finance API", version: "0.1.0" },
            servers: [{ url: "http://localhost:" + (process.env.PORT || 4000) }],
        },
    });
    await app.register(SwaggerUI, { routePrefix: "/docs" });
});