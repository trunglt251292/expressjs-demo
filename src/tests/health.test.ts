import { describe, it, expect } from 'bun:test';
import request from 'supertest';
import app from '../app';

/**
 * Test suite cho Health Check endpoint
 */
describe('Health Check', () => {
  it('should return health status', async () => {
    const response = await request(app).get('/health').expect(200);

    expect(response.body.status).toBe('OK');
    expect(response.body.timestamp).toBeDefined();
    expect(response.body.environment).toBeDefined();
  });
});

