import { Router } from 'express';
import { registerUser, loginUser } from './services/index.js';

const router = Router();

router.post('/auth/register', async (req, res, next) => {
  try {
    const user = await registerUser(req.body || {});
    res.status(201).json({ message: 'Registered', user });
  } catch (err) {
    err.status = err.status || 400;
    next(err);
  }
});

router.post('/auth/login', async (req, res, next) => {
  try {
    const result = await loginUser(req.body || {});
    res.json({ message: 'Logged in', ...result });
  } catch (err) {
    err.status = 401;
    next(err);
  }
});

export default router;
