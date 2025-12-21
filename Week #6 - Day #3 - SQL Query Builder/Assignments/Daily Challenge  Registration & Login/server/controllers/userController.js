// controllers/userController.js
const User = require('../models/User');
const validator = require('validator');

class UserController {
  // Get all users
  static async getAllUsers(req, res) {
    try {
      const users = await User.getAll();
      
      res.status(200).json({
        success: true,
        message: 'Users retrieved successfully',
        data: {
          users: users,
          total: users.length
        }
      });
      
    } catch (error) {
      console.error('Get all users error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error while fetching users',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }
  
  // Get user by ID
  static async getUserById(req, res) {
    try {
      const { id } = req.params;
      
      // Validate ID
      if (!id || isNaN(parseInt(id))) {
        return res.status(400).json({
          success: false,
          message: 'Valid user ID is required'
        });
      }
      
      const user = await User.findById(parseInt(id));
      
      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }
      
      res.status(200).json({
        success: true,
        message: 'User retrieved successfully',
        data: {
          user: user
        }
      });
      
    } catch (error) {
      console.error('Get user by ID error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error while fetching user',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }
  
  // Update user by ID
  static async updateUserById(req, res) {
    try {
      const { id } = req.params;
      const updateData = req.body;
      
      // Validate ID
      if (!id || isNaN(parseInt(id))) {
        return res.status(400).json({
          success: false,
          message: 'Valid user ID is required'
        });
      }
      
      // Check if user exists
      const existingUser = await User.findById(parseInt(id));
      if (!existingUser) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }
      
      // Validation for update data
      const validationErrors = [];
      
      if (updateData.email && !validator.isEmail(updateData.email)) {
        validationErrors.push('Valid email format is required');
      }
      
      if (updateData.first_name && updateData.first_name.length < 2) {
        validationErrors.push('First name must be at least 2 characters');
      }
      
      if (updateData.last_name && updateData.last_name.length < 2) {
        validationErrors.push('Last name must be at least 2 characters');
      }
      
      if (validationErrors.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'Validation errors',
          errors: validationErrors
        });
      }
      
      // Check if email is being updated and already exists
      if (updateData.email && updateData.email !== existingUser.email) {
        const emailExists = await User.findByUsernameOrEmail(updateData.email);
        if (emailExists && emailExists.id !== parseInt(id)) {
          return res.status(409).json({
            success: false,
            message: 'Email already exists for another user'
          });
        }
      }
      
      // Update user
      const updatedUser = await User.updateById(parseInt(id), updateData);
      
      if (!updatedUser) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }
      
      res.status(200).json({
        success: true,
        message: 'User updated successfully',
        data: {
          user: updatedUser
        }
      });
      
    } catch (error) {
      console.error('Update user error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error while updating user',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }
  
  // Delete user by ID
  static async deleteUserById(req, res) {
    try {
      const { id } = req.params;
      
      // Validate ID
      if (!id || isNaN(parseInt(id))) {
        return res.status(400).json({
          success: false,
          message: 'Valid user ID is required'
        });
      }
      
      // Check if user exists
      const existingUser = await User.findById(parseInt(id));
      if (!existingUser) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }
      
      // Delete user
      const deleted = await User.deleteById(parseInt(id));
      
      if (!deleted) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }
      
      res.status(200).json({
        success: true,
        message: 'User deleted successfully'
      });
      
    } catch (error) {
      console.error('Delete user error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error while deleting user',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }
  
  // Get user statistics
  static async getUserStats(req, res) {
    try {
      const stats = await User.getStats();
      
      res.status(200).json({
        success: true,
        message: 'User statistics retrieved successfully',
        data: {
          statistics: stats
        }
      });
      
    } catch (error) {
      console.error('Get user stats error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error while fetching statistics',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }
}

module.exports = UserController;