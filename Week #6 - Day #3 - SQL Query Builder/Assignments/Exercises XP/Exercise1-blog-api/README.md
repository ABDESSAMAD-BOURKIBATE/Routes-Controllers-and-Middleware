# Blog API

A professional RESTful API for a blog platform built with Express.js, Knex.js, and PostgreSQL.

## Features

- ✅ Complete CRUD operations for blog posts
- ✅ PostgreSQL database integration with Knex.js
- ✅ Professional MVC architecture
- ✅ Input validation and error handling
- ✅ Security middleware (Helmet, CORS)
- ✅ Environment configuration
- ✅ Database migrations
- ✅ Comprehensive API responses

## Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd Exercise1-blog-api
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

### Base URL: `http://localhost:3000/api`

| Method | Endpoint      | Description              |
|--------|---------------|--------------------------|
| GET    | `/`           | API documentation        |
| GET    | `/health`     | Health check             |
| GET    | `/posts`      | Get all blog posts       |
| GET    | `/posts/:id`  | Get specific blog post   |
| POST   | `/posts`      | Create new blog post     |
| PUT    | `/posts/:id`  | Update existing post     |
| DELETE | `/posts/:id`  | Delete blog post         |

## API Usage Examples

### 1. Get All Posts
```bash
GET /api/posts
```

### 2. Get Specific Post
```bash
GET /api/posts/1
```

### 3. Create New Post
```bash
POST /api/posts
Content-Type: application/json

{
  "title": "My First Blog Post",
  "content": "This is the content of my first blog post...",
  "author": "John Doe"
}
```

### 4. Update Post
```bash
PUT /api/posts/1
Content-Type: application/json

{
  "title": "Updated Blog Post Title",
  "content": "Updated content..."
}
```

### 5. Delete Post
```bash
DELETE /api/posts/1
```

## Database Schema

### Posts Table
```sql
CREATE TABLE posts (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  author VARCHAR(100) DEFAULT 'Anonymous',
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
│   └── postController.js    # Post business logic
├── models/
│   └── Post.js              # Post data model
├── routes/
│   ├── index.js             # API routes
│   └── posts.js             # Post routes
├── migrations/
│   └── 20241101000001_create_posts_table.js
├── knexfile.js              # Knex configuration
└── server.js                # Main application file
```

## Technologies Used

- **Express.js** - Web framework
- **Knex.js** - SQL query builder
- **PostgreSQL** - Database
- **Helmet** - Security middleware
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

## Environment Variables

```env
PORT=3000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=blog_db
DB_USER=postgres
DB_PASSWORD=your_password
```

## Error Handling

The API includes comprehensive error handling:
- Input validation errors (400)
- Resource not found errors (404)
- Server errors (500)
- Proper HTTP status codes
- Detailed error messages in development