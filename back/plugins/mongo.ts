import fp from "fastify-plugin";
import mongoose from "mongoose";

export default fp(async (app) => {
    await mongoose.connect(process.env.MONGO_URL!);
    app.log.info("Mongo connected");
    app.addHook("onClose", async () => mongoose.disconnect());
});