
import type { Request, Response, NextFunction } from "express";
import { AppError } from "../shared/errors/app-error.js";
import { container } from "../container/index.js";


const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  const statusCode = err instanceof AppError ? err.statusCode : 500;

  container.logger.error(
    { err, statusCode },
    "Request failed",
  );

  res.status(statusCode).json({
    success: false,
    message:
      err instanceof AppError
        ? err.message
        : "Internal server error",
  });
};

export default errorHandler;
