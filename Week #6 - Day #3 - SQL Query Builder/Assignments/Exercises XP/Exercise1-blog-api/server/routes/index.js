const express = require('express');
const router = express.Router();

// Health check route
router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Blog API is running successfully',
    timestamp: new Date().toISOString(),
    service: 'blog-api',
    version: '1.0.0'
  });
});

// API documentation route
router.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to Blog API',
    endpoints: {
      'GET /api/health': 'Health check',
      'GET /api/posts': 'Get all blog posts',
      'GET /api/posts/:id': 'Get specific blog post',
      'POST /api/posts': 'Create new blog post',
      'PUT /api/posts/:id': 'Update existing blog post',
      'DELETE /api/posts/:id': 'Delete blog post'
    },
    documentation: 'Visit /api/posts for CRUD operations on blog posts'
  });
});

module.exports = router;