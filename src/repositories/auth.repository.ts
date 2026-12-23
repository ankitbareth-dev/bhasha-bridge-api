import type { RegisterUserInput } from "../services/auth.service";

export async function createUser(input: RegisterUserInput) {
  
  return {
    id: crypto.randomUUID(),
    name: input.name,
    email: input.email,
    createdAt: new Date().toISOString(),
  };
}
