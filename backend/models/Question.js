import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['aptitude', 'coding', 'technical', 'hr', 'system-design'],
    required: true
  },
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    required: true
  },
  companies: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Company'
  }],
  tags: [String],
  externalLinks: [{
    platform: {
      type: String,
      enum: ['leetcode', 'geeksforgeeks', 'hackerrank', 'codeforces', 'other']
    },
    url: String,
    problemId: String
  }],
  options: [{
    text: String,
    isCorrect: Boolean
  }],
  correctAnswer: String,
  explanation: String,
  askedFrequency: {
    type: Number,
    default: 0
  },
  roundType: String,
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Question', questionSchema);
