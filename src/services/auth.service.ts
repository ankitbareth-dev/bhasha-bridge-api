import { createUser } from "../repositories/auth.repository";

export interface RegisterUserInput {
  name: string;
  email: string;
  password: string;
}

export async function registerUser(input: RegisterUserInput) {
  const passwordHash = await Bun.password.hash(input.password);

  return await createUser({
    name: input.name,
    email: input.email.trim().toLowerCase(),
    passwordHash,
  });
}
