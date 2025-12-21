// routes/auth.js
const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/authController');

// POST /register - Register a new user
router.post('/register', AuthController.register);

// POST /login - Login user
router.post('/login', AuthController.login);

// POST /change-password - Change user password
router.post('/change-password', AuthController.changePassword);

module.exports = router;