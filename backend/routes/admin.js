import express from 'express';
import Company from '../models/Company.js';
import Question from '../models/Question.js';
import Blog from '../models/Blog.js';
import User from '../models/User.js';
import SocialFeed from '../models/SocialFeed.js';
import { authMiddleware, adminMiddleware } from '../middleware/auth.js';

const router = express.Router();

// All routes require admin authentication
router.use(authMiddleware);
router.use(adminMiddleware);

// Get dashboard stats
router.get('/stats', async (req, res) => {
  try {
    const [userCount, companyCount, questionCount, blogCount, socialFeedCount] = await Promise.all([
      User.countDocuments(),
      Company.countDocuments(),
      Question.countDocuments(),
      Blog.countDocuments(),
      SocialFeed.countDocuments()
    ]);

    res.json({
      users: userCount,
      companies: companyCount,
      questions: questionCount,
      blogs: blogCount,
      socialPosts: socialFeedCount
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create company
router.post('/companies', async (req, res) => {
  try {
    const company = new Company(req.body);
    await company.save();
    res.status(201).json(company);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update company
router.put('/companies/:id', async (req, res) => {
  try {
    const company = await Company.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(company);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete company
router.delete('/companies/:id', async (req, res) => {
  try {
    await Company.findByIdAndDelete(req.params.id);
    res.json({ message: 'Company deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all users
router.get('/users', async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create social feed post
router.post('/social-feed', async (req, res) => {
  try {
    const post = new SocialFeed(req.body);
    await post.save();
    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;
