import { env } from "./src/config/env";
import { handleError } from "./src/utils/error-handler";

Bun.serve({
  port: env.PORT,

  async fetch() {
    try {
      return new Response("BhashaBridge API is running!");
    } catch (error) {
      return handleError(error);
    }
  },
});

console.log(`Server running on port ${env.PORT}`);
