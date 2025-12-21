const Book = require('../models/Book');

class BookController {
  // GET /api/books - Get all books
  static async getAllBooks(req, res) {
    try {
      const books = await Book.findAll();
      res.status(200).json({
        success: true,
        message: 'Books retrieved successfully',
        data: books,
        count: books.length
      });
    } catch (error) {
      console.error('Error fetching books:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error.message
      });
    }
  }

  // GET /api/books/:bookId - Get book by ID
  static async getBookById(req, res) {
    try {
      const { bookId } = req.params;
      
      // Validate ID
      if (!bookId || isNaN(bookId)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid book ID provided'
        });
      }

      const book = await Book.findById(parseInt(bookId));
      
      if (!book) {
        return res.status(404).json({
          success: false,
          message: 'Book not found'
        });
      }

      res.status(200).json({
        success: true,
        message: 'Book retrieved successfully',
        data: book
      });
    } catch (error) {
      console.error('Error fetching book:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error.message
      });
    }
  }

  // POST /api/books - Create new book
  static async createBook(req, res) {
    try {
      const { title, author, publishedYear, genre, description, price, pages, isbn } = req.body;
      
      // Validation
      if (!title || !author || !publishedYear) {
        return res.status(400).json({
          success: false,
          message: 'Title, author, and published year are required fields'
        });
      }

      if (title.length > 255) {
        return res.status(400).json({
          success: false,
          message: 'Title must be 255 characters or less'
        });
      }

      if (author.length > 150) {
        return res.status(400).json({
          success: false,
          message: 'Author name must be 150 characters or less'
        });
      }

      const currentYear = new Date().getFullYear();
      if (publishedYear < 1000 || publishedYear > currentYear + 1) {
        return res.status(400).json({
          success: false,
          message: `Published year must be between 1000 and ${currentYear + 1}`
        });
      }

      const bookData = {
        title: title.trim(),
        author: author.trim(),
        publishedYear: parseInt(publishedYear),
        genre: genre?.trim() || 'Fiction',
        description: description?.trim() || null,
        price: price ? parseFloat(price) : 0.00,
        pages: pages ? parseInt(pages) : 0,
        isbn: isbn?.trim() || null
      };

      const newBook = await Book.create(bookData);
      
      res.status(201).json({
        success: true,
        message: 'Book created successfully',
        data: newBook
      });
    } catch (error) {
      console.error('Error creating book:', error);
      
      // Handle unique constraint violation for ISBN
      if (error.message.includes('unique') || error.message.includes('duplicate')) {
        return res.status(409).json({
          success: false,
          message: 'A book with this ISBN already exists'
        });
      }
      
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error.message
      });
    }
  }

  // PUT /api/books/:bookId - Update book
  static async updateBook(req, res) {
    try {
      const { bookId } = req.params;
      const { title, author, publishedYear, genre, description, price, pages, isbn } = req.body;
      
      // Validate ID
      if (!bookId || isNaN(bookId)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid book ID provided'
        });
      }

      // Check if book exists
      const existingBook = await Book.findById(parseInt(bookId));
      if (!existingBook) {
        return res.status(404).json({
          success: false,
          message: 'Book not found'
        });
      }

      // Validation
      if (!title && !author && !publishedYear && !genre && !description && !price && !pages && !isbn) {
        return res.status(400).json({
          success: false,
          message: 'At least one field must be provided for update'
        });
      }

      if (title && title.length > 255) {
        return res.status(400).json({
          success: false,
          message: 'Title must be 255 characters or less'
        });
      }

      if (author && author.length > 150) {
        return res.status(400).json({
          success: false,
          message: 'Author name must be 150 characters or less'
        });
      }

      if (publishedYear) {
        const currentYear = new Date().getFullYear();
        if (publishedYear < 1000 || publishedYear > currentYear + 1) {
          return res.status(400).json({
            success: false,
            message: `Published year must be between 1000 and ${currentYear + 1}`
          });
        }
      }

      const updateData = {};
      if (title) updateData.title = title.trim();
      if (author) updateData.author = author.trim();
      if (publishedYear) updateData.publishedYear = parseInt(publishedYear);
      if (genre) updateData.genre = genre.trim();
      if (description !== undefined) updateData.description = description?.trim() || null;
      if (price !== undefined) updateData.price = parseFloat(price) || 0.00;
      if (pages !== undefined) updateData.pages = parseInt(pages) || 0;
      if (isbn !== undefined) updateData.isbn = isbn?.trim() || null;

      const updatedBook = await Book.update(parseInt(bookId), updateData);
      
      res.status(200).json({
        success: true,
        message: 'Book updated successfully',
        data: updatedBook
      });
    } catch (error) {
      console.error('Error updating book:', error);
      
      // Handle unique constraint violation for ISBN
      if (error.message.includes('unique') || error.message.includes('duplicate')) {
        return res.status(409).json({
          success: false,
          message: 'A book with this ISBN already exists'
        });
      }
      
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error.message
      });
    }
  }

  // DELETE /api/books/:bookId - Delete book
  static async deleteBook(req, res) {
    try {
      const { bookId } = req.params;
      
      // Validate ID
      if (!bookId || isNaN(bookId)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid book ID provided'
        });
      }

      // Check if book exists
      const exists = await Book.exists(parseInt(bookId));
      if (!exists) {
        return res.status(404).json({
          success: false,
          message: 'Book not found'
        });
      }

      const deleted = await Book.delete(parseInt(bookId));
      
      if (deleted) {
        res.status(200).json({
          success: true,
          message: 'Book deleted successfully'
        });
      } else {
        res.status(500).json({
          success: false,
          message: 'Failed to delete book'
        });
      }
    } catch (error) {
      console.error('Error deleting book:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error.message
      });
    }
  }

  // GET /api/books/search?q=query - Search books
  static async searchBooks(req, res) {
    try {
      const { q } = req.query;
      
      if (!q || q.trim().length < 2) {
        return res.status(400).json({
          success: false,
          message: 'Search query must be at least 2 characters long'
        });
      }

      const books = await Book.search(q.trim());
      
      res.status(200).json({
        success: true,
        message: 'Search completed successfully',
        data: books,
        count: books.length,
        query: q.trim()
      });
    } catch (error) {
      console.error('Error searching books:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error.message
      });
    }
  }
}

module.exports = BookController;