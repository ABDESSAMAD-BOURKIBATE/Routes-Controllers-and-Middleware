const express = require('express');
const router = express.Router();
const PostController = require('../controllers/postController');

// GET /posts - Get all posts
router.get('/', PostController.getAllPosts);

// GET /posts/:id - Get specific post by ID
router.get('/:id', PostController.getPostById);

// POST /posts - Create new post
router.post('/', PostController.createPost);

// PUT /posts/:id - Update existing post
router.put('/:id', PostController.updatePost);

// DELETE /posts/:id - Delete post
router.delete('/:id', PostController.deletePost);

module.exports = router;