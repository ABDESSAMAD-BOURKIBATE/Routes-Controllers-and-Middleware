const db = require('../config/database');

class Book {
  // Get all books
  static async findAll() {
    try {
      return await db('books')
        .select('*')
        .orderBy('created_at', 'desc');
    } catch (error) {
      throw new Error(`Failed to fetch books: ${error.message}`);
    }
  }

  // Get book by ID
  static async findById(id) {
    try {
      const book = await db('books')
        .where('id', id)
        .first();
      return book;
    } catch (error) {
      throw new Error(`Failed to fetch book: ${error.message}`);
    }
  }

  // Create new book
  static async create(bookData) {
    try {
      const [newBook] = await db('books')
        .insert({
          ...bookData,
          created_at: new Date(),
          updated_at: new Date()
        })
        .returning('*');
      return newBook;
    } catch (error) {
      throw new Error(`Failed to create book: ${error.message}`);
    }
  }

  // Update book by ID
  static async update(id, bookData) {
    try {
      const [updatedBook] = await db('books')
        .where('id', id)
        .update({
          ...bookData,
          updated_at: new Date()
        })
        .returning('*');
      return updatedBook;
    } catch (error) {
      throw new Error(`Failed to update book: ${error.message}`);
    }
  }

  // Delete book by ID
  static async delete(id) {
    try {
      const deletedCount = await db('books')
        .where('id', id)
        .del();
      return deletedCount > 0;
    } catch (error) {
      throw new Error(`Failed to delete book: ${error.message}`);
    }
  }

  // Check if book exists
  static async exists(id) {
    try {
      const book = await db('books')
        .where('id', id)
        .first();
      return !!book;
    } catch (error) {
      throw new Error(`Failed to check book existence: ${error.message}`);
    }
  }

  // Search books by title or author
  static async search(query) {
    try {
      return await db('books')
        .where('title', 'ilike', `%${query}%`)
        .orWhere('author', 'ilike', `%${query}%`)
        .orderBy('title');
    } catch (error) {
      throw new Error(`Failed to search books: ${error.message}`);
    }
  }

  // Get books by author
  static async findByAuthor(author) {
    try {
      return await db('books')
        .where('author', 'ilike', `%${author}%`)
        .orderBy('publishedYear', 'desc');
    } catch (error) {
      throw new Error(`Failed to fetch books by author: ${error.message}`);
    }
  }

  // Get books by year
  static async findByYear(year) {
    try {
      return await db('books')
        .where('publishedYear', year)
        .orderBy('title');
    } catch (error) {
      throw new Error(`Failed to fetch books by year: ${error.message}`);
    }
  }
}

module.exports = Book;