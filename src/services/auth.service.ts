import { createUser } from "../repositories/auth.repository";

export interface RegisterUserInput {
  name: string;
  email: string;
  password: string;
}

export async function registerUser(input: RegisterUserInput) {
  return await createUser(input);
}
