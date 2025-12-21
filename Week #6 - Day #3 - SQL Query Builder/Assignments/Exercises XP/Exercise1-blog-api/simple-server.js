require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 3000;

// In-memory data store (temporary - replace with database later)
let posts = [
  {
    id: 1,
    title: 'Getting Started with Express.js',
    content: 'Express.js is a fast, unopinionated, minimalist web framework for Node.js. It provides a robust set of features for web and mobile applications.',
    author: 'John Doe',
    created_at: new Date('2024-10-15'),
    updated_at: new Date('2024-10-15')
  },
  {
    id: 2,
    title: 'Understanding RESTful APIs',
    content: 'REST (Representational State Transfer) is an architectural style for designing networked applications. This post covers the fundamental principles of REST.',
    author: 'Jane Smith',
    created_at: new Date('2024-10-20'),
    updated_at: new Date('2024-10-20')
  },
  {
    id: 3,
    title: 'Building Modern Web Applications',
    content: 'Modern web applications require careful consideration of architecture, security, and user experience. This guide explores best practices.',
    author: 'Michael Johnson',
    created_at: new Date('2024-10-25'),
    updated_at: new Date('2024-10-25')
  }
];

let nextId = 4;

// Security middleware
app.use(helmet());

// CORS middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001'],
  credentials: true
}));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// API Routes

// GET /api - API documentation
app.get('/api', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to Blog API',
    endpoints: {
      'GET /api/health': 'Health check',
      'GET /api/posts': 'Get all blog posts',
      'GET /api/posts/:id': 'Get specific blog post',
      'POST /api/posts': 'Create new blog post',
      'PUT /api/posts/:id': 'Update existing blog post',
      'DELETE /api/posts/:id': 'Delete blog post'
    },
    documentation: 'Visit /api/posts for CRUD operations on blog posts'
  });
});

// GET /api/health - Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Blog API is running successfully',
    timestamp: new Date().toISOString(),
    service: 'blog-api',
    version: '1.0.0'
  });
});

// GET /api/posts - Get all posts
app.get('/api/posts', (req, res) => {
  try {
    res.status(200).json({
      success: true,
      message: 'Posts retrieved successfully',
      data: posts,
      count: posts.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
});

// GET /api/posts/:id - Get post by ID
app.get('/api/posts/:id', (req, res) => {
  try {
    const { id } = req.params;
    
    if (!id || isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid post ID provided'
      });
    }

    const post = posts.find(p => p.id === parseInt(id));
    
    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Post retrieved successfully',
      data: post
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
});

// POST /api/posts - Create new post
app.post('/api/posts', (req, res) => {
  try {
    const { title, content, author } = req.body;
    
    if (!title || !content) {
      return res.status(400).json({
        success: false,
        message: 'Title and content are required fields'
      });
    }

    if (title.length > 255) {
      return res.status(400).json({
        success: false,
        message: 'Title must be 255 characters or less'
      });
    }

    const newPost = {
      id: nextId++,
      title: title.trim(),
      content: content.trim(),
      author: author?.trim() || 'Anonymous',
      created_at: new Date(),
      updated_at: new Date()
    };

    posts.push(newPost);
    
    res.status(201).json({
      success: true,
      message: 'Post created successfully',
      data: newPost
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
});

// PUT /api/posts/:id - Update post
app.put('/api/posts/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, author } = req.body;
    
    if (!id || isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid post ID provided'
      });
    }

    const postIndex = posts.findIndex(p => p.id === parseInt(id));
    
    if (postIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    if (!title && !content && !author) {
      return res.status(400).json({
        success: false,
        message: 'At least one field (title, content, or author) must be provided for update'
      });
    }

    if (title && title.length > 255) {
      return res.status(400).json({
        success: false,
        message: 'Title must be 255 characters or less'
      });
    }

    // Update the post
    if (title) posts[postIndex].title = title.trim();
    if (content) posts[postIndex].content = content.trim();
    if (author) posts[postIndex].author = author.trim();
    posts[postIndex].updated_at = new Date();
    
    res.status(200).json({
      success: true,
      message: 'Post updated successfully',
      data: posts[postIndex]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
});

// DELETE /api/posts/:id - Delete post
app.delete('/api/posts/:id', (req, res) => {
  try {
    const { id } = req.params;
    
    if (!id || isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid post ID provided'
      });
    }

    const postIndex = posts.findIndex(p => p.id === parseInt(id));
    
    if (postIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    posts.splice(postIndex, 1);
    
    res.status(200).json({
      success: true,
      message: 'Post deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
});

// 404 handler for undefined routes
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.originalUrl,
    method: req.method,
    availableRoutes: {
      'GET /api': 'API documentation',
      'GET /api/health': 'Health check',
      'GET /api/posts': 'Get all posts',
      'GET /api/posts/:id': 'Get specific post',
      'POST /api/posts': 'Create new post',
      'PUT /api/posts/:id': 'Update post',
      'DELETE /api/posts/:id': 'Delete post'
    }
  });
});

// Global error handling middleware
app.use((error, req, res, next) => {
  console.error('Global error handler:', error);
  
  res.status(error.status || 500).json({
    success: false,
    message: 'Something went wrong',
    error: error.message
  });
});

// Start server
const server = app.listen(PORT, () => {
  console.log(`🚀 Blog API Server is running on port ${PORT}`);
  console.log(`📖 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🌐 API Base URL: http://localhost:${PORT}/api`);
  console.log(`📋 Health Check: http://localhost:${PORT}/api/health`);
  console.log(`📝 Posts Endpoint: http://localhost:${PORT}/api/posts`);
  console.log(`\n✅ API is ready! Try these endpoints:`);
  console.log(`   GET  http://localhost:${PORT}/api/posts`);
  console.log(`   POST http://localhost:${PORT}/api/posts`);
});

module.exports = app;