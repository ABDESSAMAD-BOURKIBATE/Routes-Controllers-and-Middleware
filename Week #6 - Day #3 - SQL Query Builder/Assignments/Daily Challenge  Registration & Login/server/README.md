# 🚀 User Management API

A comprehensive User Management API built with **Express.js**, **Knex.js**, and **PostgreSQL** that features user registration, authentication, and full CRUD operations with secure password hashing using **bcrypt**.

## 📋 Project Overview

This is a **Daily Challenge** project for **Week #6 - Day #2** focusing on building APIs with Express.js, database integration with Knex.js, and implementing secure authentication systems.

## ✨ Features

### 🔐 Authentication System
- **User Registration** with email and username uniqueness validation
- **Secure Login** using username or email
- **Password Hashing** with bcrypt (configurable salt rounds)
- **Password Change** functionality with current password verification

### 👥 User Management
- **Get All Users** with pagination-ready structure
- **Get User by ID** with detailed information
- **Update User Information** (email, first name, last name)
- **Delete User** with cascade deletion of password records
- **User Statistics** for admin dashboard

### 🛡️ Security Features
- **Bcrypt Password Hashing** with configurable salt rounds
- **Input Validation** with comprehensive error messages
- **SQL Injection Protection** using parameterized queries
- **Rate Limiting** to prevent abuse
- **CORS Protection** with configurable origins
- **Helmet Security** headers
- **Environment-based Configuration**

### 🗄️ Database Architecture
- **Two-Table Design**: Separate `users` and `hashpwd` tables
- **Database Transactions** for data consistency
- **Foreign Key Constraints** with CASCADE deletion
- **Indexed Fields** for optimal query performance
- **Migration System** for database schema management

## 🏗️ Project Structure

```
server/
├── app.js                    # Main application server
├── package.json             # Dependencies and scripts
├── knexfile.js              # Database configuration
├── .env                     # Environment variables
├── config/
│   └── database.js          # Database connection setup
├── controllers/
│   ├── authController.js    # Authentication logic
│   └── userController.js    # User management logic
├── models/
│   └── User.js              # User model with database methods
├── routes/
│   ├── index.js             # Main router
│   ├── auth.js              # Authentication routes
│   └── users.js             # User management routes
└── migrations/
    ├── 20241101000001_create_users_table.js
    └── 20241101000002_create_hashpwd_table.js
```

## 🚀 Installation & Setup

### Prerequisites
- **Node.js** (v14 or higher)
- **PostgreSQL** (v12 or higher)
- **npm** (Node Package Manager)

### Installation Steps

1. **Navigate to the server directory**:
   ```bash
   cd "Daily Challenge  Registration & Login/server"
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure PostgreSQL**:
   - Create a database named `user_management_db`
   - Update `.env` file with your database credentials

4. **Run database migrations**:
   ```bash
   npm run migrate
   ```

5. **Start the development server**:
   ```bash
   npm run dev
   ```

6. **Access the API**:
   Open your browser and visit: `http://localhost:3005`

## 📝 Environment Variables

Create a `.env` file in the server directory:

```bash
# Environment Configuration
NODE_ENV=development
PORT=3005

# Database Configuration
DB_HOST=127.0.0.1
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password_here
DB_NAME=user_management_db

# Security Configuration
JWT_SECRET=your-super-secret-jwt-key-here
BCRYPT_ROUNDS=12

# Rate Limiting
RATE_LIMIT_WINDOW=15
RATE_LIMIT_MAX=100
```

## 🎯 API Endpoints

### Authentication Routes

#### POST /api/register
Register a new user with username and email uniqueness validation.

**Request Body:**
```json
{
  "email": "john.doe@example.com",
  "username": "johndoe",
  "firstName": "John",
  "lastName": "Doe",
  "password": "securepassword123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": 1,
      "email": "john.doe@example.com",
      "username": "johndoe",
      "first_name": "John",
      "last_name": "Doe",
      "created_at": "2024-11-01T10:00:00.000Z"
    }
  }
}
```

#### POST /api/login
Login with username or email and password.

**Request Body:**
```json
{
  "identifier": "johndoe",
  "password": "securepassword123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": 1,
      "email": "john.doe@example.com",
      "username": "johndoe",
      "firstName": "John",
      "lastName": "Doe"
    }
  }
}
```

#### POST /api/change-password
Change user password with current password verification.

**Request Body:**
```json
{
  "username": "johndoe",
  "currentPassword": "oldpassword123",
  "newPassword": "newpassword456"
}
```

### User Management Routes

#### GET /api/users
Retrieve all registered users.

**Response:**
```json
{
  "success": true,
  "message": "Users retrieved successfully",
  "data": {
    "users": [...],
    "total": 5
  }
}
```

#### GET /api/users/:id
Retrieve a specific user by ID.

**Response:**
```json
{
  "success": true,
  "message": "User retrieved successfully",
  "data": {
    "user": {
      "id": 1,
      "email": "john.doe@example.com",
      "username": "johndoe",
      "first_name": "John",
      "last_name": "Doe",
      "created_at": "2024-11-01T10:00:00.000Z"
    }
  }
}
```

#### PUT /api/users/:id
Update user information by ID.

**Request Body:**
```json
{
  "email": "john.newemail@example.com",
  "first_name": "Jonathan",
  "last_name": "Smith"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User updated successfully",
  "data": {
    "user": {
      "id": 1,
      "email": "john.newemail@example.com",
      "username": "johndoe",
      "first_name": "Jonathan",
      "last_name": "Smith",
      "updated_at": "2024-11-01T11:00:00.000Z"
    }
  }
}
```

### Utility Routes

#### GET /api/info
Get API information and available endpoints.

#### GET /api/health
Health check endpoint for monitoring.

#### GET /api/users/stats
Get user statistics for admin dashboard.

## 🗄️ Database Schema

### Users Table
```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    username VARCHAR(255) NOT NULL UNIQUE,
    first_name VARCHAR(255) NOT NULL,
    last_name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### HashPwd Table
```sql
CREATE TABLE hashpwd (
    id SERIAL PRIMARY KEY,
    username VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (username) REFERENCES users(username) ON DELETE CASCADE
);
```

## 📋 Available Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with auto-restart
- `npm run migrate` - Run database migrations
- `npm run migrate:rollback` - Rollback last migration
- `npm run seed` - Run database seeds

## 🧪 Testing with Postman/curl

### Register a New User
```bash
curl -X POST http://localhost:3005/api/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "username": "testuser",
    "firstName": "Test",
    "lastName": "User",
    "password": "password123"
  }'
```

### Login User
```bash
curl -X POST http://localhost:3005/api/login \
  -H "Content-Type: application/json" \
  -d '{
    "identifier": "testuser",
    "password": "password123"
  }'
```

### Get All Users
```bash
curl -X GET http://localhost:3005/api/users
```

### Get User by ID
```bash
curl -X GET http://localhost:3005/api/users/1
```

### Update User
```bash
curl -X PUT http://localhost:3005/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{
    "first_name": "Updated",
    "last_name": "Name"
  }'
```

## 🛡️ Security Best Practices

### Password Security
- **Bcrypt Hashing** with configurable salt rounds (default: 12)
- **Minimum Password Length** validation (6 characters)
- **Separate Password Storage** in dedicated table

### Input Validation
- **Email Format** validation using validator library
- **Username Length** validation (3-20 characters)
- **Required Field** validation with clear error messages
- **SQL Injection Protection** using parameterized queries

### API Security
- **Rate Limiting** (100 requests per 15 minutes per IP)
- **Helmet Security** headers for common vulnerabilities
- **CORS Configuration** with environment-specific origins
- **Request Size Limits** (10MB max body size)

### Error Handling
- **Consistent Error Responses** with proper HTTP status codes
- **Development vs Production** error detail levels
- **Database Error Handling** with user-friendly messages
- **Graceful Shutdown** handling for production environments

## 🔍 Error Responses

All API endpoints return consistent error responses:

```json
{
  "success": false,
  "message": "Error description",
  "errors": ["Detailed error messages"],
  "timestamp": "2024-11-01T10:00:00.000Z"
}
```

### Common HTTP Status Codes
- **200** - Success
- **201** - Created (registration)
- **400** - Bad Request (validation errors)
- **401** - Unauthorized (invalid credentials)
- **404** - Not Found (user doesn't exist)
- **409** - Conflict (duplicate username/email)
- **429** - Too Many Requests (rate limit exceeded)
- **500** - Internal Server Error

## 🚀 Deployment Considerations

### Production Setup
1. Set `NODE_ENV=production`
2. Use secure database credentials
3. Configure proper CORS origins
4. Set up SSL/TLS certificates
5. Use process manager (PM2, Forever)
6. Configure reverse proxy (Nginx)
7. Set up monitoring and logging

### Environment Variables for Production
```bash
NODE_ENV=production
DATABASE_URL=postgresql://user:pass@host:port/db
JWT_SECRET=super-secure-secret-key
BCRYPT_ROUNDS=12
```

## 🔮 Future Enhancements

### Planned Features
- [ ] **JWT Token Authentication** for session management
- [ ] **Password Reset** functionality via email
- [ ] **User Roles and Permissions** (admin, user, moderator)
- [ ] **Account Verification** via email confirmation
- [ ] **Profile Picture Upload** with file handling
- [ ] **User Activity Logging** for audit trails
- [ ] **API Rate Limiting** per user/role
- [ ] **Data Export** functionality (CSV, JSON)

### Technical Improvements
- [ ] **Unit and Integration Tests** with Jest
- [ ] **API Documentation** with Swagger/OpenAPI
- [ ] **Caching Layer** with Redis
- [ ] **Database Connection Pooling** optimization
- [ ] **Containerization** with Docker
- [ ] **CI/CD Pipeline** setup
- [ ] **Performance Monitoring** with APM tools
- [ ] **Database Backup** automation

## 🤝 Contributing

This project is part of a coding bootcamp assignment. For educational purposes, feel free to:

1. Fork the repository
2. Create feature branches
3. Submit pull requests with improvements
4. Add new features or endpoints
5. Enhance security measures
6. Optimize database queries

## 📝 License

This project is created for educational purposes as part of a web development bootcamp curriculum.

## 👨‍💻 Developer

Created with ❤️ as part of **Week #6 - Day #2** Daily Challenge focusing on Express.js API development, database integration with Knex.js, and secure authentication implementation.

---

## 🎯 Learning Objectives Achieved

✅ **Express.js API Development**  
✅ **Database Integration with Knex.js**  
✅ **PostgreSQL Schema Design**  
✅ **Bcrypt Password Hashing**  
✅ **Database Transactions**  
✅ **Input Validation and Sanitization**  
✅ **Error Handling and Logging**  
✅ **Security Middleware Implementation**  
✅ **RESTful API Design Principles**  
✅ **Environment-based Configuration**  

---

**🚀 Ready to build and test your User Management API!**