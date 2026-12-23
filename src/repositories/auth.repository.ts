import { MongoServerError } from "mongodb";
import { getDatabase } from "../config/database";
import { HttpError } from "../utils/error-handler";

interface CreateUserInput {
  name: string;
  email: string;
  passwordHash: string;
}

interface UserDocument extends CreateUserInput {
  createdAt: Date;
}

export async function createUser(input: CreateUserInput) {
  const users = getDatabase().collection<UserDocument>("users");

  try {
    const user = { ...input, createdAt: new Date() };
    const result = await users.insertOne(user);

    return {
      id: result.insertedId.toHexString(),
      name: user.name,
      email: user.email,
      createdAt: user.createdAt.toISOString(),
    };
  } catch (error) {
    if (error instanceof MongoServerError && error.code === 11000) {
      throw new HttpError("An account with this email already exists", 409);
    }

    throw error;
  }
}
