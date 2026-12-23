import { env } from "./src/config/env";
import { connectToDatabase } from "./src/config/database";
import { app } from "./src/app";
import { handleError } from "./src/utils/error-handler";

await connectToDatabase();

Bun.serve({
  port: env.PORT,

  async fetch(request) {
    try {
      return await app.fetch(request);
    } catch (error) {
      return handleError(error);
    }
  },
});

console.log(`Server running on port ${env.PORT}`);
