# Book API

A professional Basic CRUD API for books management built with Express.js, Knex.js, and PostgreSQL.

## Features

- ✅ Complete CRUD operations for books
- ✅ PostgreSQL database integration with Knex.js
- ✅ Professional MVC architecture
- ✅ Advanced search functionality
- ✅ Input validation and error handling
- ✅ Security middleware (Helmet, CORS)
- ✅ Environment configuration
- ✅ Database migrations
- ✅ Comprehensive API responses

## Installation

1. **Clone or navigate to the project directory:**

   ```bash
   cd Exercise2-book-api
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Set up environment variables:**
   - Copy `.env` file and update database credentials
   - Make sure PostgreSQL is running

4. **Run database migrations:**

   ```bash
   npm run migrate
   ```

5. **Start the server:**

   ```bash
   npm start        # Production
   npm run dev      # Development with nodemon
   ```

## API Endpoints

### Base URL: `http://localhost:5000/api`

| Method | Endpoint                   | Description                      |
|--------|----------------------------|----------------------------------|
| GET    | `/`                        | API documentation                |
| GET    | `/health`                  | Health check                     |
| GET    | `/books`                   | Get all books                    |
| GET    | `/books/:bookId`           | Get specific book                |
| GET    | `/books/search?q=query`    | Search books by title or author  |
| POST   | `/books`                   | Create new book                  |
| PUT    | `/books/:bookId`           | Update existing book             |
| DELETE | `/books/:bookId`           | Delete book                      |

## API Usage Examples

### 1. Get All Books

```bash
GET /api/books
```

### 2. Get Specific Book

```bash
GET /api/books/1
```

### 3. Search Books

```bash
GET /api/books/search?q=Harry Potter
```

### 4. Create New Book

```bash
POST /api/books
Content-Type: application/json

{
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "publishedYear": 1925,
  "genre": "Fiction",
  "description": "A classic American novel...",
  "price": 12.99,
  "pages": 180,
  "isbn": "978-0-7432-7356-5"
}
```

### 5. Update Book

```bash
PUT /api/books/1
Content-Type: application/json

{
  "title": "The Great Gatsby - Revised Edition",
  "price": 14.99
}
```

### 6. Delete Book

```bash
DELETE /api/books/1
```

## Database Schema

### Books Table

```sql
CREATE TABLE books (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  author VARCHAR(150) NOT NULL,
  publishedYear INTEGER NOT NULL,
  genre VARCHAR(100) DEFAULT 'Fiction',
  description TEXT,
  price DECIMAL(10,2) DEFAULT 0.00,
  pages INTEGER DEFAULT 0,
  isbn VARCHAR(20) UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Project Structure

```
server/
├── config/
│   └── database.js          # Database connection
├── controllers/
│   └── bookController.js    # Book business logic
├── models/
│   └── Book.js              # Book data model
├── routes/
│   ├── index.js             # API routes
│   └── books.js             # Book routes
├── migrations/
│   └── 20241101000001_create_books_table.js
├── knexfile.js              # Knex configuration
└── app.js                   # Main application file
```

## Book Data Model

### Required Fields
- `title` (string, max 255 chars)
- `author` (string, max 150 chars)
- `publishedYear` (integer, 1000-current year+1)

### Optional Fields
- `genre` (string, default: "Fiction")
- `description` (text)
- `price` (decimal, default: 0.00)
- `pages` (integer, default: 0)
- `isbn` (string, unique, max 20 chars)

## Technologies Used

- **Express.js** - Web framework
- **Knex.js** - SQL query builder
- **PostgreSQL** - Database
- **Helmet** - Security middleware
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

## Environment Variables

```env
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=books_db
DB_USER=postgres
DB_PASSWORD=your_password
```

## Error Handling

The API includes comprehensive error handling:

- Input validation errors (400)
- Resource not found errors (404)
- Duplicate ISBN errors (409)
- Server errors (500)
- Proper HTTP status codes
- Detailed error messages in development

## Features Implemented

✅ **Read All** - GET /api/books  
✅ **Read Specific** - GET /api/books/:bookId  
✅ **Create** - POST /api/books  
✅ **Update** - PUT /api/books/:bookId  
✅ **Delete** - DELETE /api/books/:bookId  
✅ **Search** - GET /api/books/search?q=query  
✅ **Error Handling** - Comprehensive validation  
✅ **Database Integration** - PostgreSQL with Knex.js  
✅ **Professional Structure** - MVC pattern  