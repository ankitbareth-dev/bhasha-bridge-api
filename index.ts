import { env } from "./src/config/env";

Bun.serve({
  port: env.PORT,

  fetch() {
    return new Response("BhashaBridge API is running!");
  },
});

console.log(`Server running on port ${env.PORT}`);