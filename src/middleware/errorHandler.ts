import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import mongoose from 'mongoose';

/**
 * Error handler middleware
 * Xử lý tất cả các lỗi trong ứng dụng
 */
export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  console.error('Error:', err);

  let statusCode = (err as any).statusCode || 500;
  let message = err.message || 'Internal Server Error';

  // Xử lý Zod validation errors
  if (err instanceof ZodError) {
    statusCode = 400;
    const errorMessages = err.errors.map((e) => ({
      field: e.path.join('.'),
      message: e.message,
    }));
    res.status(statusCode).json({
      success: false,
      error: {
        message: 'Validation failed',
        details: errorMessages,
      },
    });
    return;
  }

  // Xử lý Mongoose validation errors
  if (err instanceof mongoose.Error.ValidationError) {
    statusCode = 400;
    const validationErrors = Object.values(err.errors).map((e) => e.message);
    message = validationErrors.join(', ');
  }

  // Xử lý Mongoose cast errors (invalid ID format)
  if (err instanceof mongoose.Error.CastError) {
    statusCode = 400;
    message = `Invalid ${err.path}: ${err.value}`;
  }

  // Xử lý Mongoose duplicate key errors
  if ((err as any).code === 11000) {
    statusCode = 409;
    const field = Object.keys((err as any).keyPattern)[0];
    message = `${field} already exists`;
  }

  res.status(statusCode).json({
    success: false,
    error: {
      message,
      ...(process.env.NODE_ENV !== 'production' && { stack: err.stack }),
    },
  });
};

