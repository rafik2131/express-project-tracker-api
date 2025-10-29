import express from 'express';
import authRoutes from './auth/index.js';
import projectRoutes from './project/index.js';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/projects', projectRoutes);

// Health check endpoint
router.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'ok', 
    message: 'API is running',
    timestamp: new Date().toISOString()
  });
});

export default router;

