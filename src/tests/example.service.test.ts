import { describe, it, expect, afterEach, beforeAll, afterAll } from 'bun:test';
import { ExampleService } from '../services/example.service';
import { Example } from '../models';
import { CreateExampleDto, UpdateExampleDto } from '../dto';
import { setupTestDatabase, teardownTestDatabase } from './setup';
import mongoose from 'mongoose';

/**
 * Helper function để xóa records theo IDs
 */
const cleanupRecords = async (ids: string[]): Promise<void> => {
  if (ids.length > 0) {
    const objectIds = ids.map((id) => new mongoose.Types.ObjectId(id));
    await Example.deleteMany({ _id: { $in: objectIds } });
  }
};

/**
 * Test suite cho Example Service
 */
describe('Example Service', () => {
  const createdIds: string[] = [];

  beforeAll(async () => {
    await setupTestDatabase();
  });

  afterAll(async () => {
    // Xóa tất cả records được tạo trong test
    await cleanupRecords(createdIds);
    await teardownTestDatabase();
  });

  afterEach(async () => {
    // Xóa các records được tạo trong test case vừa chạy
    await cleanupRecords(createdIds);
    createdIds.length = 0; // Clear array
  });

  describe('create', () => {
    it('should create a new example', async () => {
      const createDto: CreateExampleDto = {
        name: 'Test Example',
        description: 'Test Description',
        status: 'active',
      };

      const result = await ExampleService.create(createDto);

      expect(result).toBeDefined();
      expect(result.name).toBe(createDto.name);
      expect(result.description).toBe(createDto.description);
      expect(result.status).toBe(createDto.status);
      expect(result.id).toBeDefined();
      expect(result.createdAt).toBeDefined();
      expect(result.updatedAt).toBeDefined();
      
      // Lưu ID để cleanup
      createdIds.push(result.id);
    });

    it('should use default status if not provided', async () => {
      const createDto: CreateExampleDto = {
        name: 'Test Example',
      };

      const result = await ExampleService.create(createDto);

      expect(result.status).toBe('active');
      
      // Lưu ID để cleanup
      createdIds.push(result.id);
    });
  });

  describe('getAll', () => {
    it('should return all examples', async () => {
      const examples = await Example.create([
        { name: 'Example 1', status: 'active' },
        { name: 'Example 2', status: 'active' },
        { name: 'Example 3', status: 'inactive' },
      ]);
      
      // Lưu IDs để cleanup
      examples.forEach((ex) => createdIds.push(ex._id.toString()));

      const result = await ExampleService.getAll();

      expect(result).toBeDefined();
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBe(3);
    });

    it('should support pagination', async () => {
      // Tạo 15 examples
      const examplesData = Array.from({ length: 15 }, (_, i) => ({
        name: `Example ${i + 1}`,
        status: 'active',
      }));
      const examples = await Example.insertMany(examplesData);
      
      // Lưu IDs để cleanup
      examples.forEach((ex) => createdIds.push(ex._id.toString()));

      const result = await ExampleService.getAll({ page: 1, limit: 10 });

      expect(result.length).toBe(10);
    });

    it('should filter by status', async () => {
      const examples = await Example.create([
        { name: 'Active Example', status: 'active' },
        { name: 'Inactive Example', status: 'inactive' },
        { name: 'Another Active', status: 'active' },
      ]);
      
      // Lưu IDs để cleanup
      examples.forEach((ex) => createdIds.push(ex._id.toString()));

      const result = await ExampleService.getAll({ status: 'active' });

      expect(result.length).toBe(2);
      result.forEach((item) => {
        expect(item.status).toBe('active');
      });
    });

    it('should support search', async () => {
      const examples = await Example.create([
        { name: 'Test Example 1', status: 'active' },
        { name: 'Another Example', status: 'active' },
        { name: 'Test Example 2', status: 'active' },
      ]);
      
      // Lưu IDs để cleanup
      examples.forEach((ex) => createdIds.push(ex._id.toString()));

      const result = await ExampleService.getAll({ search: 'Test' });

      expect(result.length).toBe(2);
      result.forEach((item) => {
        expect(item.name).toContain('Test');
      });
    });
  });

  describe('getById', () => {
    it('should return an example by id', async () => {
      const example = await Example.create({
        name: 'Test Example',
        status: 'active',
      });
      
      // Lưu ID để cleanup
      createdIds.push(example._id.toString());

      const result = await ExampleService.getById(example._id.toString());

      expect(result).toBeDefined();
      expect(result?.id).toBe(example._id.toString());
      expect(result?.name).toBe('Test Example');
    });

    it('should return null if example not found', async () => {
      const fakeId = '507f1f77bcf86cd799439011';

      const result = await ExampleService.getById(fakeId);

      expect(result).toBeNull();
    });
  });

  describe('update', () => {
    it('should update an example', async () => {
      const example = await Example.create({
        name: 'Original Name',
        status: 'active',
      });
      
      // Lưu ID để cleanup
      createdIds.push(example._id.toString());

      const updateDto: UpdateExampleDto = {
        name: 'Updated Name',
        description: 'Updated Description',
      };

      const result = await ExampleService.update(
        example._id.toString(),
        updateDto
      );

      expect(result).toBeDefined();
      expect(result?.name).toBe(updateDto.name);
      expect(result?.description).toBe(updateDto.description);
    });

    it('should return null if example not found', async () => {
      const fakeId = '507f1f77bcf86cd799439011';
      const updateDto: UpdateExampleDto = {
        name: 'Updated Name',
      };

      const result = await ExampleService.update(fakeId, updateDto);

      expect(result).toBeNull();
    });
  });

  describe('delete', () => {
    it('should delete an example', async () => {
      const example = await Example.create({
        name: 'Test Example',
        status: 'active',
      });
      
      // Lưu ID để cleanup (mặc dù đã bị xóa, nhưng vẫn lưu để đảm bảo)
      createdIds.push(example._id.toString());

      const result = await ExampleService.delete(example._id.toString());

      expect(result).toBe(true);

      // Verify example is deleted
      const deletedExample = await Example.findById(example._id);
      expect(deletedExample).toBeNull();
    });

    it('should return false if example not found', async () => {
      const fakeId = '507f1f77bcf86cd799439011';

      const result = await ExampleService.delete(fakeId);

      expect(result).toBe(false);
    });
  });
});

