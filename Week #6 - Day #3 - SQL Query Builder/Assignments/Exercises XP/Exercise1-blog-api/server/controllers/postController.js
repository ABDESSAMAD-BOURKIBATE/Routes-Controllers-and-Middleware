const Post = require('../models/Post');

class PostController {
  // GET /posts - Get all posts
  static async getAllPosts(req, res) {
    try {
      const posts = await Post.findAll();
      res.status(200).json({
        success: true,
        message: 'Posts retrieved successfully',
        data: posts,
        count: posts.length
      });
    } catch (error) {
      console.error('Error fetching posts:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error.message
      });
    }
  }

  // GET /posts/:id - Get post by ID
  static async getPostById(req, res) {
    try {
      const { id } = req.params;
      
      // Validate ID
      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid post ID provided'
        });
      }

      const post = await Post.findById(parseInt(id));
      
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
      console.error('Error fetching post:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error.message
      });
    }
  }

  // POST /posts - Create new post
  static async createPost(req, res) {
    try {
      const { title, content, author } = req.body;
      
      // Validation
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

      const postData = {
        title: title.trim(),
        content: content.trim(),
        author: author?.trim() || 'Anonymous'
      };

      const newPost = await Post.create(postData);
      
      res.status(201).json({
        success: true,
        message: 'Post created successfully',
        data: newPost
      });
    } catch (error) {
      console.error('Error creating post:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error.message
      });
    }
  }

  // PUT /posts/:id - Update post
  static async updatePost(req, res) {
    try {
      const { id } = req.params;
      const { title, content, author } = req.body;
      
      // Validate ID
      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid post ID provided'
        });
      }

      // Check if post exists
      const existingPost = await Post.findById(parseInt(id));
      if (!existingPost) {
        return res.status(404).json({
          success: false,
          message: 'Post not found'
        });
      }

      // Validation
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

      const updateData = {};
      if (title) updateData.title = title.trim();
      if (content) updateData.content = content.trim();
      if (author) updateData.author = author.trim();

      const updatedPost = await Post.update(parseInt(id), updateData);
      
      res.status(200).json({
        success: true,
        message: 'Post updated successfully',
        data: updatedPost
      });
    } catch (error) {
      console.error('Error updating post:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error.message
      });
    }
  }

  // DELETE /posts/:id - Delete post
  static async deletePost(req, res) {
    try {
      const { id } = req.params;
      
      // Validate ID
      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid post ID provided'
        });
      }

      // Check if post exists
      const exists = await Post.exists(parseInt(id));
      if (!exists) {
        return res.status(404).json({
          success: false,
          message: 'Post not found'
        });
      }

      const deleted = await Post.delete(parseInt(id));
      
      if (deleted) {
        res.status(200).json({
          success: true,
          message: 'Post deleted successfully'
        });
      } else {
        res.status(500).json({
          success: false,
          message: 'Failed to delete post'
        });
      }
    } catch (error) {
      console.error('Error deleting post:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error.message
      });
    }
  }
}

module.exports = PostController;