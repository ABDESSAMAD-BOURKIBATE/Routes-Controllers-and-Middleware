# Express Middleware Exercise - Complete Summary

## Tasks Completed ✅

### Task 1: Create middleware to retrieve date and time
- Created `dateTimeMiddleware` function
- Extracts current date (DD/MM/YYYY format)  
- Extracts current time (HH:MM:SS format)
- Logs to console and attaches to request object

### Task 2: Create 2 routes
- `/home` - Home page route
- `/about` - About page route

### Task 3: Apply middleware before every route
- Used `app.use(dateTimeMiddleware)` for global middleware
- Applied to all routes automatically

### Task 4: Apply middleware before the 2nd route only
- Added `dateTimeMiddleware` as parameter to `/about` route
- This route now has both global and specific middleware

## Project Files

### Basic Implementation (app.js)
- Simple middleware demonstration
- Basic routes with date/time functionality
- Runs on port 3001

### Advanced Implementation (app-advanced.js)
- Multiple middleware types
- Request logging and counting
- Authentication middleware
- Error handling
- API endpoints
- Runs on port 3002

## Usage
```bash
npm start          # Run basic app
npm run advanced   # Run advanced app
```

## Testing
- Basic server: http://localhost:3001
- Advanced server: http://localhost:3002
- Visit `/about` route to see middleware called twice

## Result
All exercise requirements completed successfully with additional advanced features.