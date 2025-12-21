// app.js
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

// Import database connection
const db = require('./config/database');

// Import routes
const routes = require('./routes/index');

// Create Express app
const app = express();
const PORT = process.env.PORT || 3005;

// Security middleware
app.use(helmet({
  contentSecurityPolicy: false, // For API, we can disable CSP
}));

// CORS middleware
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://yourdomain.com'] 
    : ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:8080'],
  credentials: true
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: (process.env.RATE_LIMIT_WINDOW || 15) * 60 * 1000, // 15 minutes
  max: process.env.RATE_LIMIT_MAX || 100, // limit each IP to 100 requests per windowMs
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again later.'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

app.use(limiter);

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path} - IP: ${req.ip}`);
  next();
});

// API routes
app.use('/api', routes);

// Root route with API documentation
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: '🚀 User Management API Server',
    version: '1.0.0',
    documentation: {
      info: 'GET /api/info - API information and endpoints',
      health: 'GET /api/health - Health check',
      endpoints: {
        authentication: {
          register: 'POST /api/register',
          login: 'POST /api/login',
          changePassword: 'POST /api/change-password'
        },
        userManagement: {
          getAllUsers: 'GET /api/users',
          getUserById: 'GET /api/users/:id',
          updateUser: 'PUT /api/users/:id',
          deleteUser: 'DELETE /api/users/:id',
          getUserStats: 'GET /api/users/stats'
        }
      }
    },
    exampleUsage: {
      register: {
        method: 'POST',
        url: '/api/register',
        body: {
          email: 'john.doe@example.com',
          username: 'johndoe',
          firstName: 'John',
          lastName: 'Doe',
          password: 'securepassword123'
        }
      },
      login: {
        method: 'POST',
        url: '/api/login',
        body: {
          identifier: 'johndoe', // or email
          password: 'securepassword123'
        }
      }
    }
  });
});

// 404 handler for undefined routes
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.originalUrl,
    method: req.method,
    timestamp: new Date().toISOString()
  });
});

// Global error handler
app.use((error, req, res, next) => {
  console.error('Global Error Handler:', error);
  
  // Database connection errors
  if (error.code === 'ECONNREFUSED') {
    return res.status(503).json({
      success: false,
      message: 'Database connection failed',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Service temporarily unavailable'
    });
  }
  
  // Validation errors
  if (error.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      errors: Object.values(error.errors).map(e => e.message)
    });
  }
  
  // JSON parsing errors
  if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
    return res.status(400).json({
      success: false,
      message: 'Invalid JSON format'
    });
  }
  
  // Default error response
  res.status(error.status || 500).json({
    success: false,
    message: error.message || 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? error.stack : undefined,
    timestamp: new Date().toISOString()
  });
});

// Graceful shutdown handlers
const gracefulShutdown = (signal) => {
  console.log(`\n🔄 Received ${signal}. Starting graceful shutdown...`);
  
  server.close(() => {
    console.log('✅ HTTP server closed.');
    
    // Close database connection
    db.destroy(() => {
      console.log('✅ Database connection closed.');
      console.log('👋 Graceful shutdown completed.');
      process.exit(0);
    });
  });
  
  // Force exit if graceful shutdown takes too long
  setTimeout(() => {
    console.error('❌ Graceful shutdown timeout. Force exiting...');
    process.exit(1);
  }, 10000);
};

// Test database connection and start server
async function startServer() {
  try {
    // Test database connection
    await db.raw('SELECT 1');
    console.log('✅ Database connection established successfully.');
    
    // Start server
    const server = app.listen(PORT, () => {
      console.log('\n' + '='.repeat(60));
      console.log('🚀 USER MANAGEMENT API SERVER STARTED');
      console.log('='.repeat(60));
      console.log(`📍 Server running on: http://localhost:${PORT}`);
      console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
      console.log(`📊 Database: PostgreSQL`);
      console.log('\n📋 Available API Endpoints:');
      console.log('   🔐 POST /api/register - Register new user');
      console.log('   🔑 POST /api/login - User login');
      console.log('   🔄 POST /api/change-password - Change password');
      console.log('   👥 GET  /api/users - Get all users');
      console.log('   👤 GET  /api/users/:id - Get user by ID');
      console.log('   ✏️  PUT  /api/users/:id - Update user');
      console.log('   🗑️  DELETE /api/users/:id - Delete user');
      console.log('   📈 GET  /api/users/stats - User statistics');
      console.log('   ℹ️  GET  /api/info - API information');
      console.log('   ❤️  GET  /api/health - Health check');
      console.log('\n🛠️ Tools & Features:');
      console.log('   ✅ Express.js with Router');
      console.log('   ✅ Knex.js with PostgreSQL');
      console.log('   ✅ Bcrypt password hashing');
      console.log('   ✅ Database transactions');
      console.log('   ✅ Input validation');
      console.log('   ✅ Security middleware (Helmet, CORS, Rate Limiting)');
      console.log('   ✅ Error handling & logging');
      console.log('   ✅ Graceful shutdown');
      console.log('='.repeat(60) + '\n');
    });
    
    // Store server reference for graceful shutdown
    global.server = server;
    
    // Graceful shutdown listeners
    process.on('SIGINT', () => gracefulShutdown('SIGINT'));
    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
    
    return server;
    
  } catch (error) {
    console.error('❌ Failed to start server:', error.message);
    
    if (error.code === 'ECONNREFUSED') {
      console.error('\n🔧 Database Connection Issue:');
      console.error('   Make sure PostgreSQL is running');
      console.error('   Check your database configuration in .env file');
      console.error('   Verify database credentials and connection settings');
    }
    
    process.exit(1);
  }
}

// Start the server
startServer();

module.exports = app;