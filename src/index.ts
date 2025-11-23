import app from './app';
import { config } from './config';
import { connectDatabase } from './config/database';

/**
 * Khởi động server Express
 */
const startServer = async (): Promise<void> => {
  try {
    // Kết nối database trước khi start server
    await connectDatabase();

    const PORT = config.port || 3000;

    app.listen(PORT, () => {
      console.log(`🚀 Server is running on port ${PORT}`);
      console.log(`📍 Environment: ${config.env}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

