const express = require('express');
const router = express.Router();
const BookController = require('../controllers/bookController');

// GET /api/books/search?q=query - Search books (must be before /:bookId route)
router.get('/search', BookController.searchBooks);

// GET /api/books - Get all books
router.get('/', BookController.getAllBooks);

// GET /api/books/:bookId - Get specific book by ID
router.get('/:bookId', BookController.getBookById);

// POST /api/books - Create new book
router.post('/', BookController.createBook);

// PUT /api/books/:bookId - Update existing book
router.put('/:bookId', BookController.updateBook);

// DELETE /api/books/:bookId - Delete book
router.delete('/:bookId', BookController.deleteBook);

module.exports = router;