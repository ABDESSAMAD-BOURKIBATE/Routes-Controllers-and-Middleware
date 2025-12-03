# Express Middleware Exercise

## Description
Complete Express middleware exercise demonstrating date and time middleware functionality with both basic and advanced implementations.

## Features
- Date and time middleware that logs current date and time
- Global middleware applied to all routes
- Route-specific middleware for specific endpoints
- Advanced middleware examples (logging, authentication, error handling)
- Multiple server configurations

## Installation
```bash
npm install
```

## Usage

### Basic Server (Port 3001)
```bash
npm start
# or
node app.js
```

### Advanced Server (Port 3002)
```bash
npm run advanced
# or
node app-advanced.js
```

## Routes

### Basic Server Routes
- GET `/` - Root page
- GET `/home` - Home page with global middleware
- GET `/about` - About page with global + specific middleware
- GET `/contact` - Contact page with global middleware

### Advanced Server Routes
- GET `/` - Root page with multiple middlewares
- GET `/home` - Home page with logging and counting
- GET `/about` - About page with double date middleware
- GET `/protected?auth=true` - Protected route with authentication
- GET `/api/data` - API endpoint with multiple middlewares

## How it works
1. Global middleware is applied to all routes using `app.use()`
2. Route-specific middleware is applied to specific routes
3. Middleware logs date and time in DD/MM/YYYY and HH:MM:SS format
4. Date and time are attached to request object for use in routes
5. Advanced server includes logging, counting, and authentication middleware

## Project Structure
- `app.js` - Basic middleware implementation
- `app-advanced.js` - Advanced middleware examples
- `package.json` - Project dependencies and scripts
- `README.md` - This file
- `SUMMARY.md` - Task completion summary