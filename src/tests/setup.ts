import { connectDatabase, disconnectDatabase } from '../config/database';
import mongoose from 'mongoose';

/**
 * Test setup và teardown
 * Sử dụng trong mỗi test file với beforeEach/afterEach
 */

/**
 * Setup database connection cho tests
 */
export const setupTestDatabase = async (): Promise<void> => {
  // Kiểm tra xem đã kết nối chưa
  if (mongoose.connection.readyState === 0) {
    await connectDatabase();
  }
};

/**
 * Teardown database connection sau tests
 */
export const teardownTestDatabase = async (): Promise<void> => {
  await disconnectDatabase();
};

