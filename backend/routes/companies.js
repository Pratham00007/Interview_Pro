import express from 'express';
import Company from '../models/Company.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Get all companies
router.get('/', async (req, res) => {
  try {
    const { search, difficulty, industry } = req.query;
    let query = {};

    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }
    if (difficulty) {
      query.difficulty = difficulty;
    }
    if (industry) {
      query.industry = industry;
    }

    const companies = await Company.find(query)
      .select('-commonQuestions')
      .sort({ name: 1 });
    
    res.json(companies);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get single company with full details
router.get('/:id', async (req, res) => {
  try {
    const company = await Company.findById(req.params.id)
      .populate('commonQuestions');
    
    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }

    res.json(company);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Save/unsave company
router.post('/:id/save', authMiddleware, async (req, res) => {
  try {
    const user = req.user;
    const companyId = req.params.id;

    const index = user.savedCompanies.indexOf(companyId);
    if (index === -1) {
      user.savedCompanies.push(companyId);
    } else {
      user.savedCompanies.splice(index, 1);
    }

    await user.save();
    res.json({ savedCompanies: user.savedCompanies });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;
