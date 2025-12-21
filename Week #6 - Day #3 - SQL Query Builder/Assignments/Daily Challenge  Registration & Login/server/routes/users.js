// routes/users.js
const express = require('express');
const router = express.Router();
const UserController = require('../controllers/userController');

// GET /users - Get all users
router.get('/', UserController.getAllUsers);

// GET /users/stats - Get user statistics
router.get('/stats', UserController.getUserStats);

// GET /users/:id - Get user by ID
router.get('/:id', UserController.getUserById);

// PUT /users/:id - Update user by ID
router.put('/:id', UserController.updateUserById);

// DELETE /users/:id - Delete user by ID (optional, for admin purposes)
router.delete('/:id', UserController.deleteUserById);

module.exports = router;