const express = require('express');
const app = express();
const PORT = 3002;

// =================================
// MIDDLEWARE EXAMPLES
// =================================

// 1. Basic Date/Time Middleware
const dateTimeMiddleware = (req, res, next) => {
    const now = new Date();
    const date = now.toLocaleDateString('en-US');
    const time = now.toLocaleTimeString('en-US');
    
    console.log(`🕒 [DATE-TIME MIDDLEWARE] ${date} - ${time}`);
    req.timestamp = { date, time };
    next();
};

// 2. Logging Middleware
const loggerMiddleware = (req, res, next) => {
    console.log(`📝 [LOGGER] ${req.method} ${req.url} - ${new Date().toISOString()}`);
    next();
};

// 3. Request Counter Middleware
let requestCount = 0;
const counterMiddleware = (req, res, next) => {
    requestCount++;
    console.log(`📊 [COUNTER] Request #${requestCount}`);
    req.requestNumber = requestCount;
    next();
};

// 4. Authentication Middleware
const authMiddleware = (req, res, next) => {
    const isAuthenticated = req.query.auth === 'true';
    if (isAuthenticated) {
        console.log('✅ [AUTH] User authenticated');
        req.user = { id: 1, name: 'Student' };
        next();
    } else {
        console.log('❌ [AUTH] User not authenticated');
        res.status(401).json({ error: 'Authentication required. Add ?auth=true to URL' });
    }
};

// =================================
// APPLYING MIDDLEWARE
// =================================

// Global middleware (applied to ALL routes)
app.use(loggerMiddleware);      // Logging for all requests
app.use(counterMiddleware);     // Count all requests
app.use(dateTimeMiddleware);    // Date/time for all requests

// JSON parsing middleware
app.use(express.json());

// =================================
// ROUTES
// =================================

// Root route - only global middleware
app.get('/', (req, res) => {
    console.log('🏠 Handling root route');
    res.json({
        message: 'Welcome to Advanced Middleware Example',
        requestNumber: req.requestNumber,
        timestamp: req.timestamp,
        routes: {
            '/': 'Root page (global middleware only)',
            '/home': 'Home page (global middleware only)',
            '/about': 'About page (global + specific date middleware)',
            '/protected': 'Protected route (global + auth middleware)',
            '/api/data': 'API endpoint with multiple middlewares'
        }
    });
});

// Home route - only global middleware
app.get('/home', (req, res) => {
    console.log('🏠 Handling home route');
    res.json({
        page: 'Home',
        message: 'This is the home page',
        requestNumber: req.requestNumber,
        timestamp: req.timestamp,
        middleware: 'Global middleware only'
    });
});

// About route - global middleware + additional date middleware
app.get('/about', dateTimeMiddleware, (req, res) => {
    console.log('ℹ️  Handling about route');
    res.json({
        page: 'About',
        message: 'This is the about page',
        requestNumber: req.requestNumber,
        timestamp: req.timestamp,
        middleware: 'Global middleware + Additional date middleware'
    });
});

// Protected route - global middleware + auth middleware
app.get('/protected', authMiddleware, (req, res) => {
    console.log('🔒 Handling protected route');
    res.json({
        page: 'Protected',
        message: 'Welcome to the protected area!',
        user: req.user,
        requestNumber: req.requestNumber,
        timestamp: req.timestamp,
        middleware: 'Global middleware + Authentication middleware'
    });
});

// API route with multiple specific middlewares
app.get('/api/data', 
    // Multiple middlewares can be chained
    (req, res, next) => {
        console.log('🔧 [API PREP] Preparing API response');
        req.apiVersion = 'v1.0';
        next();
    },
    (req, res, next) => {
        console.log('📊 [DATA PROCESSING] Processing data...');
        req.processedData = [
            { id: 1, name: 'Item 1' },
            { id: 2, name: 'Item 2' },
            { id: 3, name: 'Item 3' }
        ];
        next();
    },
    (req, res) => {
        console.log('📤 [API RESPONSE] Sending API response');
        res.json({
            apiVersion: req.apiVersion,
            data: req.processedData,
            requestNumber: req.requestNumber,
            timestamp: req.timestamp,
            middleware: 'Global middleware + API preparation + Data processing'
        });
    }
);

// Error handling middleware (should be last)
app.use((err, req, res, next) => {
    console.error('❌ [ERROR HANDLER]', err.message);
    res.status(500).json({
        error: 'Something went wrong!',
        message: err.message,
        timestamp: new Date().toISOString()
    });
});

// 404 handler (should be last after error handler)
app.use('*', (req, res) => {
    console.log('🚫 [404] Route not found:', req.url);
    res.status(404).json({
        error: 'Route not found',
        requestedUrl: req.url,
        requestNumber: req.requestNumber,
        timestamp: req.timestamp,
        availableRoutes: ['/', '/home', '/about', '/protected?auth=true', '/api/data']
    });
});

// Start server
app.listen(PORT, () => {
    console.log('\n' + '='.repeat(50));
    console.log('🚀 ADVANCED MIDDLEWARE SERVER STARTED');
    console.log('='.repeat(50));
    console.log(`📍 Server running on: http://localhost:${PORT}`);
    console.log('\n📋 Available Routes:');
    console.log(`   🏠 http://localhost:${PORT}/`);
    console.log(`   🏠 http://localhost:${PORT}/home`);
    console.log(`   ℹ️  http://localhost:${PORT}/about`);
    console.log(`   🔒 http://localhost:${PORT}/protected?auth=true`);
    console.log(`   📊 http://localhost:${PORT}/api/data`);
    console.log('\n🔧 Middleware Features:');
    console.log('   ✅ Request logging');
    console.log('   ✅ Request counting');
    console.log('   ✅ Date/time tracking');
    console.log('   ✅ Authentication example');
    console.log('   ✅ Error handling');
    console.log('   ✅ Multiple middleware chaining');
    console.log('='.repeat(50) + '\n');
});