import express from 'express';
import PracticeSession from '../models/PracticeSession.js';
import Question from '../models/Question.js';
import Company from '../models/Company.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Start practice session
router.post('/start', authMiddleware, async (req, res) => {
  try {
    const { companyId, roundNumber, roundType } = req.body;

    // Get questions for this round
    const questions = await Question.find({
      companies: companyId,
      type: roundType
    }).limit(10);

    if (questions.length === 0) {
      return res.status(404).json({ message: 'No questions found for this round' });
    }

    const session = new PracticeSession({
      user: req.user._id,
      company: companyId,
      roundNumber,
      roundType,
      totalQuestions: questions.length,
      questions: questions.map(q => ({
        question: q._id,
        userAnswer: '',
        isCorrect: false,
        timeTaken: 0
      }))
    });

    await session.save();
    await session.populate('questions.question');
    await session.populate('company', 'name logo');

    res.status(201).json(session);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Submit answer
router.post('/submit-answer', authMiddleware, async (req, res) => {
  try {
    const { sessionId, questionId, answer, timeTaken } = req.body;

    const session = await PracticeSession.findOne({
      _id: sessionId,
      user: req.user._id
    });

    if (!session) {
      return res.status(404).json({ message: 'Session not found' });
    }

    const question = await Question.findById(questionId);
    const questionIndex = session.questions.findIndex(
      q => q.question.toString() === questionId
    );

    if (questionIndex === -1) {
      return res.status(404).json({ message: 'Question not found in session' });
    }

    // Check if answer is correct
    let isCorrect = false;
    if (question.type === 'aptitude' || question.type === 'technical') {
      isCorrect = answer === question.correctAnswer;
    }

    session.questions[questionIndex].userAnswer = answer;
    session.questions[questionIndex].isCorrect = isCorrect;
    session.questions[questionIndex].timeTaken = timeTaken;

    if (isCorrect) {
      session.correctAnswers += 1;
    }

    await session.save();
    res.json({ isCorrect, correctAnswer: question.correctAnswer });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Complete session and generate report
router.post('/complete', authMiddleware, async (req, res) => {
  try {
    const { sessionId } = req.body;

    const session = await PracticeSession.findOne({
      _id: sessionId,
      user: req.user._id
    }).populate('questions.question').populate('company', 'name logo');

    if (!session) {
      return res.status(404).json({ message: 'Session not found' });
    }

    // Calculate score
    const score = (session.correctAnswers / session.totalQuestions) * 100;
    session.score = score;
    session.status = 'completed';
    session.completedAt = new Date();
    session.passed = score >= 60; // 60% passing threshold

    // Generate feedback
    const strengths = [];
    const weaknesses = [];
    const recommendations = [];

    if (score >= 80) {
      strengths.push('Excellent performance overall');
      strengths.push('Strong grasp of core concepts');
      recommendations.push('Focus on more advanced problems');
    } else if (score >= 60) {
      strengths.push('Good understanding of basic concepts');
      weaknesses.push('Need improvement in complex problems');
      recommendations.push('Practice more medium and hard level questions');
    } else {
      weaknesses.push('Need to strengthen fundamental concepts');
      weaknesses.push('Requires more practice');
      recommendations.push('Start with easy level questions');
      recommendations.push('Review concepts before attempting questions');
    }

    // Analyze by question type
    const typePerformance = {};
    session.questions.forEach(q => {
      const type = q.question.type;
      if (!typePerformance[type]) {
        typePerformance[type] = { correct: 0, total: 0 };
      }
      typePerformance[type].total += 1;
      if (q.isCorrect) {
        typePerformance[type].correct += 1;
      }
    });

    Object.entries(typePerformance).forEach(([type, perf]) => {
      const accuracy = (perf.correct / perf.total) * 100;
      if (accuracy < 50) {
        weaknesses.push(`Weak in ${type} questions`);
        recommendations.push(`Focus more on ${type} topics`);
      } else if (accuracy >= 80) {
        strengths.push(`Strong in ${type} questions`);
      }
    });

    session.feedback = {
      strengths: strengths.slice(0, 5),
      weaknesses: weaknesses.slice(0, 5),
      recommendations: recommendations.slice(0, 5)
    };

    await session.save();

    // Add to user's practice history
    req.user.practiceHistory.push({
      company: session.company._id,
      round: session.roundType,
      score: session.score,
      completedAt: session.completedAt
    });
    await req.user.save();

    res.json(session);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get user's practice history
router.get('/history', authMiddleware, async (req, res) => {
  try {
    const sessions = await PracticeSession.find({
      user: req.user._id,
      status: 'completed'
    })
      .populate('company', 'name logo')
      .sort({ completedAt: -1 });

    res.json(sessions);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get session details
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const session = await PracticeSession.findOne({
      _id: req.params.id,
      user: req.user._id
    })
      .populate('questions.question')
      .populate('company', 'name logo');

    if (!session) {
      return res.status(404).json({ message: 'Session not found' });
    }

    res.json(session);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;
