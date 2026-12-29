
import type { Request, Response, NextFunction } from "express";
import type pino from "pino";
import { AppError } from "../shared/errors/app-error.js";

export const createErrorHandler = (logger: pino.Logger) => {
  return (
    err: Error,
    _req: Request,
    res: Response,
    _next: NextFunction,
  ) => {
    const statusCode =
      err instanceof AppError ? err.statusCode : 500;

    logger.error({ err, statusCode }, "Request failed");

    res.status(statusCode).json({
      success: false,
      message:
        err instanceof AppError
          ? err.message
          : "Internal server error",
    });
  };
};
