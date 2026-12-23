import { MongoClient, type Db } from "mongodb";
import { env } from "./env";

const client = new MongoClient(env.MONGODB_URI);
let database: Db | undefined;

export async function connectToDatabase(): Promise<void> {
  await client.connect();
  database = client.db();
  await database.collection("users").createIndex({ email: 1 }, { unique: true });
  console.log("Connected to MongoDB");
}

export function getDatabase(): Db {
  if (!database) {
    throw new Error("MongoDB has not been initialized");
  }

  return database;
}
