import express from 'express';
import SocialFeed from '../models/SocialFeed.js';

const router = express.Router();

// Get social feed posts
router.get('/', async (req, res) => {
  try {
    const { company, platform, category, sentiment } = req.query;
    let query = {};

    if (company) {
      query.companyName = { $regex: company, $options: 'i' };
    }
    if (platform) {
      query.platform = platform;
    }
    if (category) {
      query.category = category;
    }
    if (sentiment) {
      query.sentiment = sentiment;
    }

    const posts = await SocialFeed.find(query)
      .sort({ postedDate: -1 })
      .limit(50);
    
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get single post
router.get('/:id', async (req, res) => {
  try {
    const post = await SocialFeed.findById(req.params.id);
    
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    res.json(post);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;
