import { Request, Response, NextFunction } from 'express';

/**
 * 404 Not Found handler middleware
 * Xử lý các route không tồn tại
 */
export const notFoundHandler = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  res.status(404).json({
    success: false,
    error: {
      message: `Route ${req.originalUrl} not found`,
    },
  });
};

