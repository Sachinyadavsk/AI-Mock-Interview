import { defineConfig } from "drizzle-kit";

export default defineConfig({
    dialect: "postgresql",
    schema: "./utils/schema.js",
    //   out: "./drizzle",
    dbCredentials: {
        url: "postgresql://neondb_owner:npg_Yei9kVgZM6Nh@ep-twilight-flower-ah7tjqn6.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require",
    },
});
