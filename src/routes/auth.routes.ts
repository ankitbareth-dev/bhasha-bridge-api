import { registerController } from "../controllers/auth.controller";

export async function registerRoute(request: Request): Promise<Response> {
  return await registerController(request);
}
