// models/User.js
const db = require('../config/database');
const bcrypt = require('bcryptjs');

class User {
  // Create a new user with transaction
  static async create(userData) {
    const { email, username, firstName, lastName, password } = userData;
    
    // Use transaction to ensure data consistency
    return db.transaction(async (trx) => {
      try {
        // Hash the password
        const saltRounds = parseInt(process.env.BCRYPT_ROUNDS) || 12;
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        
        // Insert user data
        const [user] = await trx('users')
          .insert({
            email: email.toLowerCase(),
            username: username.toLowerCase(),
            first_name: firstName,
            last_name: lastName
          })
          .returning(['id', 'email', 'username', 'first_name', 'last_name', 'created_at']);
        
        // Insert hashed password
        await trx('hashpwd')
          .insert({
            username: username.toLowerCase(),
            password: hashedPassword
          });
        
        return user;
      } catch (error) {
        throw error;
      }
    });
  }
  
  // Find user by username or email
  static async findByUsernameOrEmail(identifier) {
    const user = await db('users')
      .where('username', identifier.toLowerCase())
      .orWhere('email', identifier.toLowerCase())
      .first();
    
    return user;
  }
  
  // Find user by ID
  static async findById(id) {
    const user = await db('users')
      .where('id', id)
      .first();
    
    return user;
  }
  
  // Get all users
  static async getAll() {
    const users = await db('users')
      .select(['id', 'email', 'username', 'first_name', 'last_name', 'created_at'])
      .orderBy('created_at', 'desc');
    
    return users;
  }
  
  // Update user by ID
  static async updateById(id, updateData) {
    const allowedFields = ['email', 'first_name', 'last_name'];
    const updateObject = {};
    
    // Filter only allowed fields
    Object.keys(updateData).forEach(key => {
      if (allowedFields.includes(key)) {
        updateObject[key] = updateData[key];
      }
    });
    
    // Add updated_at timestamp
    updateObject.updated_at = db.fn.now();
    
    const [user] = await db('users')
      .where('id', id)
      .update(updateObject)
      .returning(['id', 'email', 'username', 'first_name', 'last_name', 'updated_at']);
    
    return user;
  }
  
  // Delete user by ID
  static async deleteById(id) {
    // The CASCADE constraint will automatically delete the hashpwd record
    const deletedCount = await db('users')
      .where('id', id)
      .del();
    
    return deletedCount > 0;
  }
  
  // Verify password for login
  static async verifyPassword(username, password) {
    const hashRecord = await db('hashpwd')
      .where('username', username.toLowerCase())
      .first();
    
    if (!hashRecord) {
      return false;
    }
    
    const isValid = await bcrypt.compare(password, hashRecord.password);
    return isValid;
  }
  
  // Update password
  static async updatePassword(username, newPassword) {
    const saltRounds = parseInt(process.env.BCRYPT_ROUNDS) || 12;
    const hashedPassword = await bcrypt.hash(newPassword, saltRounds);
    
    const [updated] = await db('hashpwd')
      .where('username', username.toLowerCase())
      .update({
        password: hashedPassword,
        updated_at: db.fn.now()
      })
      .returning('id');
    
    return !!updated;
  }
  
  // Check if user exists by username or email
  static async exists(username, email) {
    const existingUser = await db('users')
      .where('username', username.toLowerCase())
      .orWhere('email', email.toLowerCase())
      .first();
    
    return !!existingUser;
  }
  
  // Get user statistics
  static async getStats() {
    const totalUsers = await db('users').count('id as count').first();
    const recentUsers = await db('users')
      .where('created_at', '>', db.raw("NOW() - INTERVAL '7 days'"))
      .count('id as count')
      .first();
    
    return {
      total: parseInt(totalUsers.count),
      recent: parseInt(recentUsers.count)
    };
  }
}

module.exports = User;