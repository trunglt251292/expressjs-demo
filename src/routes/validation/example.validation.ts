import { z } from 'zod';

/**
 * Validation schemas cho Example
 */

/**
 * Schema cho tạo mới example
 */
export const createExampleSchema = z.object({
  body: z.object({
    name: z
      .string({
        required_error: 'Name is required',
        invalid_type_error: 'Name must be a string',
      })
      .min(1, 'Name cannot be empty')
      .max(100, 'Name cannot exceed 100 characters')
      .trim(),
    description: z
      .string()
      .max(500, 'Description cannot exceed 500 characters')
      .trim()
      .optional(),
    status: z
      .enum(['active', 'inactive', 'pending'], {
        errorMap: () => ({
          message: 'Status must be one of: active, inactive, pending',
        }),
      })
      .optional()
      .default('active'),
  }),
});

/**
 * Schema cho cập nhật example
 */
export const updateExampleSchema = z.object({
  body: z.object({
    name: z
      .string()
      .min(1, 'Name cannot be empty')
      .max(100, 'Name cannot exceed 100 characters')
      .trim()
      .optional(),
    description: z
      .string()
      .max(500, 'Description cannot exceed 500 characters')
      .trim()
      .optional(),
    status: z
      .enum(['active', 'inactive', 'pending'], {
        errorMap: () => ({
          message: 'Status must be one of: active, inactive, pending',
        }),
      })
      .optional(),
  }),
});

/**
 * Schema cho query parameters
 */
export const queryExampleSchema = z.object({
  query: z.object({
    page: z
      .string()
      .optional()
      .transform((val) => (val ? parseInt(val, 10) : undefined))
      .pipe(z.number().int().positive().optional()),
    limit: z
      .string()
      .optional()
      .transform((val) => (val ? parseInt(val, 10) : undefined))
      .pipe(z.number().int().positive().max(100).optional()),
    search: z.string().trim().optional(),
    status: z.enum(['active', 'inactive', 'pending']).optional(),
  }),
});

/**
 * Schema cho params (ID)
 */
export const paramsSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'ID is required'),
  }),
});

/**
 * Schema cho update với params
 */
export const updateExampleWithParamsSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'ID is required'),
  }),
  body: z.object({
    name: z
      .string()
      .min(1, 'Name cannot be empty')
      .max(100, 'Name cannot exceed 100 characters')
      .trim()
      .optional(),
    description: z
      .string()
      .max(500, 'Description cannot exceed 500 characters')
      .trim()
      .optional(),
    status: z
      .enum(['active', 'inactive', 'pending'], {
        errorMap: () => ({
          message: 'Status must be one of: active, inactive, pending',
        }),
      })
      .optional(),
  }),
});
