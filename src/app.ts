import { registerRoute } from "./routes/auth.routes";

type RouteHandler = (request: Request) => Promise<Response>;

const routes = new Map<string, RouteHandler>([
  ["GET /", async () => new Response("BhashaBridge API is running!")],
  ["POST /api/auth/register", registerRoute],
]);

export const app = {
  async fetch(request: Request): Promise<Response> {
    const route = routes.get(`${request.method} ${new URL(request.url).pathname}`);

    if (!route) {
      return Response.json(
        { success: false, error: { message: "Route not found" } },
        { status: 404 },
      );
    }

    return await route(request);
  },
};
