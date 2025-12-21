const express = require('express');
const router = express.Router();

// Health check route
router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Book API is running successfully',
    timestamp: new Date().toISOString(),
    service: 'book-api',
    version: '1.0.0'
  });
});

// API documentation route
router.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to Book API',
    endpoints: {
      'GET /api/health': 'Health check',
      'GET /api/books': 'Get all books',
      'GET /api/books/:bookId': 'Get specific book',
      'GET /api/books/search?q=query': 'Search books by title or author',
      'POST /api/books': 'Create new book',
      'PUT /api/books/:bookId': 'Update existing book',
      'DELETE /api/books/:bookId': 'Delete book'
    },
    documentation: 'Visit /api/books for CRUD operations on books'
  });
});

module.exports = router;