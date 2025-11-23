import { Request, Response, NextFunction } from 'express';
import { ExampleService } from '../services/example.service';
import {
  CreateExampleDto,
  UpdateExampleDto,
  QueryExampleDto,
} from '../dto';

/**
 * Example controller
 * Controller mẫu để tham khảo
 */
export class ExampleController {
  /**
   * Lấy danh sách example
   */
  static getAll = async (
    req: Request<{}, {}, {}, QueryExampleDto>,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const query = req.query;
      const data = await ExampleService.getAll(query);
      res.json({
        success: true,
        data,
        message: 'Get all examples',
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Lấy một example theo ID
   */
  static getById = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { id } = req.params;
      const data = await ExampleService.getById(id);
      if (!data) {
        res.status(404).json({
          success: false,
          error: { message: 'Example not found' },
        });
        return;
      }
      res.json({
        success: true,
        data,
        message: 'Get example by id',
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Tạo mới example
   */
  static create = async (
    req: Request<{}, {}, CreateExampleDto>,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const createDto: CreateExampleDto = req.body;
      const data = await ExampleService.create(createDto);
      res.status(201).json({
        success: true,
        data,
        message: 'Example created',
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Cập nhật example
   */
  static update = async (
    req: Request<{ id: string }, {}, UpdateExampleDto>,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { id } = req.params;
      const updateDto: UpdateExampleDto = req.body;
      const data = await ExampleService.update(id, updateDto);
      if (!data) {
        res.status(404).json({
          success: false,
          error: { message: 'Example not found' },
        });
        return;
      }
      res.json({
        success: true,
        data,
        message: 'Example updated',
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Xóa example
   */
  static delete = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { id } = req.params;
      const deleted = await ExampleService.delete(id);
      if (!deleted) {
        res.status(404).json({
          success: false,
          error: { message: 'Example not found' },
        });
        return;
      }
      res.json({
        success: true,
        message: 'Example deleted',
      });
    } catch (error) {
      next(error);
    }
  };
}

