import { Router } from 'express';
import { ExampleController } from '../controllers/example.controller';
import { validate } from '../middleware/validate';
import {
  createExampleSchema,
  updateExampleWithParamsSchema,
  queryExampleSchema,
  paramsSchema,
} from './validation';

const router = Router();

/**
 * Example routes
 * Định nghĩa các routes cho Example resource
 */

// GET /api/example - Lấy danh sách examples
router.get(
  '/',
  validate(queryExampleSchema),
  ExampleController.getAll
);

// GET /api/example/:id - Lấy một example theo ID
router.get(
  '/:id',
  validate(paramsSchema),
  ExampleController.getById
);

// POST /api/example - Tạo mới example
router.post(
  '/',
  validate(createExampleSchema),
  ExampleController.create
);

// PUT /api/example/:id - Cập nhật example
router.put(
  '/:id',
  validate(updateExampleWithParamsSchema),
  ExampleController.update
);

// DELETE /api/example/:id - Xóa example
router.delete(
  '/:id',
  validate(paramsSchema),
  ExampleController.delete
);

export default router;

