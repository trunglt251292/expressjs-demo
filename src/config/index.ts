import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

/**
 * Cấu hình ứng dụng từ environment variables
 */
export const config = {
  env: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '3000', 10),
  corsOrigin: process.env.CORS_ORIGIN || '*',
  mongoUri: process.env.MONGO_URI || 'mongodb://localhost:27017/express-demo',
};

