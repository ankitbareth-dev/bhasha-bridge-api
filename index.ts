import { env } from "./src/config/env";
import { app } from "./src/app";
import { handleError } from "./src/utils/error-handler";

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
