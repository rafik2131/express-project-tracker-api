import express from 'express';
import { signup, login } from '#@/modules/auth/index.js';

const router = express.Router();

// Register endpoint
router.post('/register', async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // Only allow setting admin role explicitly (in real app, you'd have a super-admin)
    const userRole = role === 'admin' ? 'admin' : 'member';
    
    const result = await signup(email, password, userRole);
    
    res.status(201).json({
      message: 'User registered successfully',
      ...result
    });
  } catch (error) {
    if (error.message.includes('already exists')) {
      return res.status(409).json({ error: error.message });
    }
    res.status(400).json({ error: error.message });
  }
});

// Login endpoint
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const result = await login(email, password);
    
    res.status(200).json({
      message: 'Login successful',
      ...result
    });
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
});

export default router;

