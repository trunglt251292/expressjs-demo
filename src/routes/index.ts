import { Router } from 'express';
// import exampleRoutes from './example.routes';

const router = Router();

// Mount routes here
// router.use('/example', exampleRoutes);

/**
 * API root endpoint
 */
router.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Express TypeScript API',
    version: '1.0.0',
  });
});

export default router;

