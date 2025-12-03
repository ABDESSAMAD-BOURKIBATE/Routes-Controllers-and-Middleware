const express = require('express');
const app = express();
const PORT = 3001;

// Middleware function that retrieves today's date and current time
const dateTimeMiddleware = (req, res, next) => {
    const now = new Date();
    
    // Format date as DD/MM/YYYY
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    const date = `${day}/${month}/${year}`;
    
    // Format time as HH:MM:SS
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    const time = `${hours}:${minutes}:${seconds}`;
    
    console.log(`[MIDDLEWARE] Current Date: ${date}, Current Time: ${time}`);
    
    // Attach date and time to request object for use in routes
    req.currentDate = date;
    req.currentTime = time;
    
    next(); // Call next middleware or route handler
};

// 1. Apply middleware before every route
app.use(dateTimeMiddleware);

// Route 1 - This will use the global middleware
app.get('/home', (req, res) => {
    console.log("-----In the Home Page-----");
    res.json({
        message: 'Welcome to Home Page',
        date: req.currentDate,
        time: req.currentTime,
        note: 'This route uses global middleware'
    });
});

// 2. Apply middleware specifically before the second route
app.get('/about', dateTimeMiddleware, (req, res) => {
    console.log("-----In the About Page-----");
    res.json({
        message: 'Welcome to About Page',
        date: req.currentDate,
        time: req.currentTime,
        note: 'This route uses both global middleware and specific middleware'
    });
});

// Additional route without specific middleware (only global)
app.get('/contact', (req, res) => {
    console.log("-----In the Contact Page-----");
    res.json({
        message: 'Welcome to Contact Page',
        date: req.currentDate,
        time: req.currentTime,
        note: 'This route uses only global middleware'
    });
});

// Root route
app.get('/', (req, res) => {
    console.log("-----In the Root Page-----");
    res.json({
        message: 'Welcome to Express Middleware Exercise',
        date: req.currentDate,
        time: req.currentTime,
        availableRoutes: ['/home', '/about', '/contact'],
        note: 'This root route uses global middleware'
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Example app listening on port ${PORT}!`);
    console.log(`Visit: http://localhost:${PORT}`);
    console.log('Available routes:');
    console.log('- GET / (Root page)');
    console.log('- GET /home (Home page with global middleware)');
    console.log('- GET /about (About page with global + specific middleware)');
    console.log('- GET /contact (Contact page with global middleware)');
});