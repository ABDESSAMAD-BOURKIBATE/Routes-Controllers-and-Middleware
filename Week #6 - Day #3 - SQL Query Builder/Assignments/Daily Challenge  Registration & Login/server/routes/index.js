// routes/index.js
const express = require('express');
const router = express.Router();

// Import route modules
const authRoutes = require('./auth');
const userRoutes = require('./users');

// Mount routes
router.use('/', authRoutes);      // /register, /login
router.use('/users', userRoutes); // /users, /users/:id

// API info route
router.get('/api/info', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'User Management API',
    version: '1.0.0',
    endpoints: {
      authentication: {
        'POST /register': 'Register a new user',
        'POST /login': 'Login with username/email and password',
        'POST /change-password': 'Change user password'
      },
      users: {
        'GET /users': 'Get all users',
        'GET /users/stats': 'Get user statistics',
        'GET /users/:id': 'Get user by ID',
        'PUT /users/:id': 'Update user by ID',
        'DELETE /users/:id': 'Delete user by ID'
      }
    }
  });
});

// Health check route
router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API is healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

module.exports = router;