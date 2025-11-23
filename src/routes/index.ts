import { Router } from 'express';
import exampleRoutes from './example.routes';

const router = Router();

/**
 * API root endpoint
 */
router.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Express TypeScript API',
    version: '1.0.0',
  });
});

// Mount routes here
router.use('/example', exampleRoutes);

export default router;

