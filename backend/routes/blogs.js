import express from 'express';
import Blog from '../models/Blog.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Get all blogs
router.get('/', async (req, res) => {
  try {
    const { company, search, featured } = req.query;
    let query = { status: 'published' };

    if (company) {
      query.companyName = { $regex: company, $options: 'i' };
    }
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } }
      ];
    }
    if (featured) {
      query.featured = featured === 'true';
    }

    const blogs = await Blog.find(query)
      .populate('author', 'name avatar company position')
      .sort({ createdAt: -1 })
      .limit(50);
    
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get single blog
router.get('/:id', async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id)
      .populate('author', 'name avatar company position')
      .populate('comments.user', 'name avatar');
    
    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    // Increment views
    blog.views += 1;
    await blog.save();

    res.json(blog);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create blog
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { title, content, companyName, position, experience, salary, tags, tips } = req.body;

    const blog = new Blog({
      title,
      content,
      author: req.user._id,
      companyName,
      position,
      experience,
      salary,
      tags,
      tips
    });

    await blog.save();
    await blog.populate('author', 'name avatar company position');

    res.status(201).json(blog);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Like/unlike blog
router.post('/:id/like', authMiddleware, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    
    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    const index = blog.likedBy.indexOf(req.user._id);
    if (index === -1) {
      blog.likedBy.push(req.user._id);
      blog.likes += 1;
    } else {
      blog.likedBy.splice(index, 1);
      blog.likes -= 1;
    }

    await blog.save();
    res.json({ likes: blog.likes, liked: index === -1 });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Add comment
router.post('/:id/comment', authMiddleware, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    
    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    blog.comments.push({
      user: req.user._id,
      text: req.body.text
    });

    await blog.save();
    await blog.populate('comments.user', 'name avatar');

    res.json(blog.comments);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;
