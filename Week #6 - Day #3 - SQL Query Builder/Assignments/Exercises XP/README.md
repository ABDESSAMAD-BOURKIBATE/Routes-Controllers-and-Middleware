# 🌟 Express.js & Knex.js RESTful API Exercises

Welcome to the comprehensive RESTful API exercises using Express.js, Knex.js, and PostgreSQL! This repository contains two professional-grade exercises that will teach you to build robust APIs with database integration.

## 📚 What You Will Learn

- ✅ **Express.js Framework** - Building RESTful APIs
- ✅ **Knex.js Query Builder** - Database operations and migrations  
- ✅ **PostgreSQL Integration** - Professional database setup
- ✅ **MVC Architecture** - Separation of concerns
- ✅ **Error Handling** - Comprehensive validation and responses
- ✅ **Security Best Practices** - Helmet, CORS, input validation
- ✅ **Professional Project Structure** - Industry-standard organization

## 🚀 Prerequisites

Before starting these exercises, ensure you have:

- **Node.js** (v16 or higher)
- **PostgreSQL** (v12 or higher)
- **npm** or **yarn** package manager
- **Basic knowledge** of JavaScript, Express.js, and SQL

## 📁 Project Structure

```
Week #6 - Day #3 - SQL Query Builder/
└── Assignments/
    └── Exercises XP/
        ├── Exercise1-blog-api/          # Blog Platform API
        │   ├── server/
        │   │   ├── config/              # Database configuration
        │   │   ├── controllers/         # Business logic
        │   │   ├── models/              # Data models
        │   │   ├── routes/              # API routes
        │   │   ├── migrations/          # Database migrations
        │   │   ├── seeds/               # Sample data
        │   │   ├── knexfile.js          # Knex configuration
        │   │   └── server.js            # Main application
        │   ├── package.json
        │   ├── .env
        │   └── README.md
        │
        └── Exercise2-book-api/          # Books Management API
            ├── server/
            │   ├── config/              # Database configuration
            │   ├── controllers/         # Business logic
            │   ├── models/              # Data models
            │   ├── routes/              # API routes
            │   ├── migrations/          # Database migrations
            │   ├── seeds/               # Sample data
            │   ├── knexfile.js          # Knex configuration
            │   └── app.js               # Main application
            ├── package.json
            ├── .env
            └── README.md
```

## 🌟 Exercise 1: Blog Platform API

### Features
- Complete CRUD operations for blog posts
- PostgreSQL database with Knex.js
- Professional MVC architecture
- Comprehensive error handling
- Security middleware (Helmet, CORS)

### API Endpoints
- `GET /api/posts` - Get all blog posts
- `GET /api/posts/:id` - Get specific post
- `POST /api/posts` - Create new post
- `PUT /api/posts/:id` - Update post
- `DELETE /api/posts/:id` - Delete post

### Quick Start
```bash
# Navigate to Exercise 1
cd "Exercise1-blog-api"

# Install dependencies
npm install

# Set up environment (update .env with your database credentials)
# Create PostgreSQL database named 'blog_db'

# Run migrations
npm run migrate

# Seed sample data (optional)
npm run seed

# Start development server
npm run dev
```

**Server runs on:** `http://localhost:3000`

## 🌟 Exercise 2: Books Management API

### Features
- Complete CRUD operations for books
- Advanced search functionality
- Enhanced validation and error handling
- Professional project structure
- Sample data included

### API Endpoints
- `GET /api/books` - Get all books
- `GET /api/books/:bookId` - Get specific book
- `GET /api/books/search?q=query` - Search books
- `POST /api/books` - Create new book
- `PUT /api/books/:bookId` - Update book
- `DELETE /api/books/:bookId` - Delete book

### Quick Start
```bash
# Navigate to Exercise 2
cd "Exercise2-book-api"

# Install dependencies
npm install

# Set up environment (update .env with your database credentials)
# Create PostgreSQL database named 'books_db'

# Run migrations
npm run migrate

# Seed sample data (optional)
npm run seed

# Start development server
npm run dev
```

**Server runs on:** `http://localhost:5000`

## 🗄️ Database Setup

### 1. Install PostgreSQL
- Download from [postgresql.org](https://www.postgresql.org/download/)
- Follow installation instructions for your OS
- Remember the password you set for the `postgres` user

### 2. Create Databases
```sql
-- Connect to PostgreSQL as postgres user
-- Create databases for both exercises

CREATE DATABASE blog_db;
CREATE DATABASE books_db;

-- Verify databases were created
\l
```

### 3. Update Environment Files
Update the `.env` files in both projects with your database credentials:

```env
# Example .env configuration
PORT=3000  # 3000 for blog-api, 5000 for book-api
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=blog_db  # or books_db for Exercise 2
DB_USER=postgres
DB_PASSWORD=your_actual_password
```

## 🧪 Testing Your APIs

### Using curl (Command Line)

**Exercise 1 - Blog API:**
```bash
# Health check
curl http://localhost:3000/api/health

# Get all posts
curl http://localhost:3000/api/posts

# Create new post
curl -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -d '{"title":"My Test Post","content":"This is test content","author":"Test User"}'
```

**Exercise 2 - Book API:**
```bash
# Health check
curl http://localhost:5000/api/health

# Get all books
curl http://localhost:5000/api/books

# Search books
curl "http://localhost:5000/api/books/search?q=gatsby"

# Create new book
curl -X POST http://localhost:5000/api/books \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Book","author":"Test Author","publishedYear":2024}'
```

### Using Browser
- Visit `http://localhost:3000/api` for Blog API documentation
- Visit `http://localhost:5000/api` for Book API documentation

## 📋 Common Commands

```bash
# Install dependencies
npm install

# Start development server (with auto-reload)
npm run dev

# Start production server
npm start

# Run database migrations
npm run migrate

# Rollback last migration
npm run rollback

# Seed database with sample data
npm run seed
```

## 🔍 Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Ensure PostgreSQL is running
   - Verify database credentials in `.env`
   - Check if databases exist

2. **Port Already in Use**
   - Change PORT in `.env` file
   - Kill existing process: `lsof -ti:3000 | xargs kill -9`

3. **Migration Errors**
   - Ensure database exists
   - Check Knex configuration
   - Run `npm run rollback` then `npm run migrate`

### Getting Help
- Check the individual README files in each exercise
- Review error messages in console
- Verify all dependencies are installed

## 🎯 Learning Objectives Achieved

After completing these exercises, you will have:

- ✅ Built two professional RESTful APIs
- ✅ Implemented complete CRUD operations
- ✅ Used Knex.js for database operations
- ✅ Applied MVC architectural pattern
- ✅ Implemented proper error handling
- ✅ Used security best practices
- ✅ Created database migrations and seeds
- ✅ Structured professional Node.js projects

## 🚀 Next Steps

1. **Complete both exercises** following the instructions
2. **Test all API endpoints** using curl or Postman
3. **Experiment with the code** - try adding new features
4. **Deploy to production** - try platforms like Heroku or Railway

## 💡 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [Knex.js Documentation](https://knexjs.org/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [REST API Best Practices](https://restfulapi.net/)

---

**Duration:** Approximately 2-3 hours  
**Difficulty:** Intermediate  
**Good luck with your exercises!** 🎉