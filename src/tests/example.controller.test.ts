import { describe, it, expect, afterEach, beforeAll, afterAll } from 'bun:test';
import request from 'supertest';
import app from '../app';
import { Example } from '../models';
import mongoose from 'mongoose';
import { setupTestDatabase, teardownTestDatabase } from './setup';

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
 * Test suite cho Example Controller
 */
describe('Example Controller', () => {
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

  describe('POST /api/example', () => {
    it('should create a new example', async () => {
      const newExample = {
        name: 'Test Example',
        description: 'Test Description',
        status: 'active',
      };

      const response = await request(app)
        .post('/api/example')
        .send(newExample)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.name).toBe(newExample.name);
      expect(response.body.data.description).toBe(newExample.description);
      expect(response.body.data.status).toBe(newExample.status);
      expect(response.body.data.id).toBeDefined();
      
      // Lưu ID để cleanup sau
      createdIds.push(response.body.data.id);
    });

    it('should return 400 if name is missing', async () => {
      const invalidExample = {
        description: 'Test Description',
      };

      const response = await request(app)
        .post('/api/example')
        .send(invalidExample)
        .expect(400);

      expect(response.body.success).toBe(false);
    });
  });

  describe('GET /api/example', () => {
    it('should get all examples', async () => {
      // Tạo một vài examples
      const examples = await Example.create([
        { name: 'Example 1', status: 'active' },
        { name: 'Example 2', status: 'active' },
      ]);
      
      // Lưu IDs để cleanup
      examples.forEach((ex) => createdIds.push(ex._id.toString()));

      const response = await request(app)
        .get('/api/example')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.data.length).toBe(2);
    });

    it('should support pagination', async () => {
      // Tạo nhiều examples
      const examplesData = Array.from({ length: 15 }, (_, i) => ({
        name: `Example ${i + 1}`,
        status: 'active',
      }));
      const examples = await Example.insertMany(examplesData);
      
      // Lưu IDs để cleanup
      examples.forEach((ex) => createdIds.push(ex._id.toString()));

      const response = await request(app)
        .get('/api/example?page=1&limit=10')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.length).toBe(10);
    });

    it('should support search query', async () => {
      const examples = await Example.create([
        { name: 'Test Example 1', status: 'active' },
        { name: 'Another Example', status: 'active' },
      ]);
      
      // Lưu IDs để cleanup
      examples.forEach((ex) => createdIds.push(ex._id.toString()));

      const response = await request(app)
        .get('/api/example?search=Test')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.length).toBe(1);
      expect(response.body.data[0].name).toContain('Test');
    });
  });

  describe('GET /api/example/:id', () => {
    it('should get an example by id', async () => {
      const example = await Example.create({
        name: 'Test Example',
        status: 'active',
      });
      
      // Lưu ID để cleanup
      createdIds.push(example._id.toString());

      const response = await request(app)
        .get(`/api/example/${example._id}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe(example._id.toString());
      expect(response.body.data.name).toBe('Test Example');
    });

    it('should return 404 if example not found', async () => {
      const fakeId = new mongoose.Types.ObjectId();

      const response = await request(app)
        .get(`/api/example/${fakeId}`)
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.error.message).toBe('Example not found');
    });
  });

  describe('PUT /api/example/:id', () => {
    it('should update an example', async () => {
      const example = await Example.create({
        name: 'Original Name',
        status: 'active',
      });
      
      // Lưu ID để cleanup
      createdIds.push(example._id.toString());

      const updateData = {
        name: 'Updated Name',
        description: 'Updated Description',
      };

      const response = await request(app)
        .put(`/api/example/${example._id}`)
        .send(updateData)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.name).toBe(updateData.name);
      expect(response.body.data.description).toBe(updateData.description);
    });

    it('should return 404 if example not found', async () => {
      const fakeId = new mongoose.Types.ObjectId();

      const response = await request(app)
        .put(`/api/example/${fakeId}`)
        .send({ name: 'Updated Name' })
        .expect(404);

      expect(response.body.success).toBe(false);
    });
  });

  describe('DELETE /api/example/:id', () => {
    it('should delete an example', async () => {
      const example = await Example.create({
        name: 'Test Example',
        status: 'active',
      });
      
      // Lưu ID để cleanup (mặc dù đã bị xóa, nhưng vẫn lưu để đảm bảo)
      createdIds.push(example._id.toString());

      const response = await request(app)
        .delete(`/api/example/${example._id}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('Example deleted');

      // Verify example is deleted
      const deletedExample = await Example.findById(example._id);
      expect(deletedExample).toBeNull();
    });

    it('should return 404 if example not found', async () => {
      const fakeId = new mongoose.Types.ObjectId();

      const response = await request(app)
        .delete(`/api/example/${fakeId}`)
        .expect(404);

      expect(response.body.success).toBe(false);
    });
  });
});

