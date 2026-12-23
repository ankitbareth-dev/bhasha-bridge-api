import { z } from "zod";
import { registerUser } from "../services/auth.service";
import { HttpError } from "../utils/error-handler";

const registerSchema = z.object({
  name: z.string().trim().min(1),
  email: z.email(),
  password: z.string().min(8),
});

export async function registerController(request: Request): Promise<Response> {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    throw new HttpError("Request body must be valid JSON", 400);
  }

  const result = registerSchema.safeParse(body);

  if (!result.success) {
    throw new HttpError("Name, valid email, and password (at least 8 characters) are required", 400);
  }

  const user = await registerUser(result.data);

  return Response.json({ success: true, data: user }, { status: 201 });
}
