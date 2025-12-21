// controllers/authController.js
const User = require('../models/User');
const validator = require('validator');

class AuthController {
  // Register a new user
  static async register(req, res) {
    try {
      const { email, username, firstName, lastName, password } = req.body;
      
      // Validation
      const validationErrors = [];
      
      if (!email || !validator.isEmail(email)) {
        validationErrors.push('Valid email is required');
      }
      
      if (!username || username.length < 3 || username.length > 20) {
        validationErrors.push('Username must be between 3 and 20 characters');
      }
      
      if (!firstName || firstName.length < 2) {
        validationErrors.push('First name must be at least 2 characters');
      }
      
      if (!lastName || lastName.length < 2) {
        validationErrors.push('Last name must be at least 2 characters');
      }
      
      if (!password || password.length < 6) {
        validationErrors.push('Password must be at least 6 characters');
      }
      
      if (validationErrors.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'Validation errors',
          errors: validationErrors
        });
      }
      
      // Check if user already exists
      const userExists = await User.exists(username, email);
      if (userExists) {
        return res.status(409).json({
          success: false,
          message: 'User with this username or email already exists'
        });
      }
      
      // Create user
      const newUser = await User.create({
        email,
        username,
        firstName,
        lastName,
        password
      });
      
      res.status(201).json({
        success: true,
        message: 'User registered successfully',
        data: {
          user: newUser
        }
      });
      
    } catch (error) {
      console.error('Registration error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error during registration',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }
  
  // Login user
  static async login(req, res) {
    try {
      const { identifier, password } = req.body; // identifier can be username or email
      
      // Validation
      if (!identifier || !password) {
        return res.status(400).json({
          success: false,
          message: 'Username/email and password are required'
        });
      }
      
      // Find user by username or email
      const user = await User.findByUsernameOrEmail(identifier);
      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'Invalid credentials'
        });
      }
      
      // Verify password
      const isPasswordValid = await User.verifyPassword(user.username, password);
      if (!isPasswordValid) {
        return res.status(401).json({
          success: false,
          message: 'Invalid credentials'
        });
      }
      
      // Successful login
      res.status(200).json({
        success: true,
        message: 'Login successful',
        data: {
          user: {
            id: user.id,
            email: user.email,
            username: user.username,
            firstName: user.first_name,
            lastName: user.last_name
          }
        }
      });
      
    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error during login',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }
  
  // Change password
  static async changePassword(req, res) {
    try {
      const { username, currentPassword, newPassword } = req.body;
      
      // Validation
      if (!username || !currentPassword || !newPassword) {
        return res.status(400).json({
          success: false,
          message: 'Username, current password, and new password are required'
        });
      }
      
      if (newPassword.length < 6) {
        return res.status(400).json({
          success: false,
          message: 'New password must be at least 6 characters'
        });
      }
      
      // Verify current password
      const isCurrentPasswordValid = await User.verifyPassword(username, currentPassword);
      if (!isCurrentPasswordValid) {
        return res.status(401).json({
          success: false,
          message: 'Current password is incorrect'
        });
      }
      
      // Update password
      const passwordUpdated = await User.updatePassword(username, newPassword);
      if (!passwordUpdated) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }
      
      res.status(200).json({
        success: true,
        message: 'Password updated successfully'
      });
      
    } catch (error) {
      console.error('Change password error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error during password change',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }
}

module.exports = AuthController;