const db = require('../config/database');

class Post {
  // Get all posts
  static async findAll() {
    try {
      return await db('posts')
        .select('*')
        .orderBy('created_at', 'desc');
    } catch (error) {
      throw new Error(`Failed to fetch posts: ${error.message}`);
    }
  }

  // Get post by ID
  static async findById(id) {
    try {
      const post = await db('posts')
        .where('id', id)
        .first();
      return post;
    } catch (error) {
      throw new Error(`Failed to fetch post: ${error.message}`);
    }
  }

  // Create new post
  static async create(postData) {
    try {
      const [newPost] = await db('posts')
        .insert({
          ...postData,
          created_at: new Date(),
          updated_at: new Date()
        })
        .returning('*');
      return newPost;
    } catch (error) {
      throw new Error(`Failed to create post: ${error.message}`);
    }
  }

  // Update post by ID
  static async update(id, postData) {
    try {
      const [updatedPost] = await db('posts')
        .where('id', id)
        .update({
          ...postData,
          updated_at: new Date()
        })
        .returning('*');
      return updatedPost;
    } catch (error) {
      throw new Error(`Failed to update post: ${error.message}`);
    }
  }

  // Delete post by ID
  static async delete(id) {
    try {
      const deletedCount = await db('posts')
        .where('id', id)
        .del();
      return deletedCount > 0;
    } catch (error) {
      throw new Error(`Failed to delete post: ${error.message}`);
    }
  }

  // Check if post exists
  static async exists(id) {
    try {
      const post = await db('posts')
        .where('id', id)
        .first();
      return !!post;
    } catch (error) {
      throw new Error(`Failed to check post existence: ${error.message}`);
    }
  }
}

module.exports = Post;