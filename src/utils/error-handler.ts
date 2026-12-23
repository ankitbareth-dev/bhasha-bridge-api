import { env } from "../config/env";

export class HttpError extends Error {
  constructor(
    message: string,
    public readonly statusCode = 500,
  ) {
    super(message);
    this.name = "HttpError";
  }
}

export function handleError(error: unknown): Response {
  const isHttpError = error instanceof HttpError;
  const statusCode = isHttpError ? error.statusCode : 500;

  if (!isHttpError) {
    console.error("Unhandled request error:", error);
  }

  const message =
    isHttpError || env.NODE_ENV !== "production"
      ? error instanceof Error
        ? error.message
        : "An unexpected error occurred"
      : "Internal server error";

  return Response.json(
    {
      success: false,
      error: {
        message,
      },
    },
    { status: statusCode },
  );
}
