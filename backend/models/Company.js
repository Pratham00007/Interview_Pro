import mongoose from 'mongoose';

const companySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  logo: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  industry: {
    type: String,
    required: true
  },
  headquarters: {
    type: String,
    required: true
  },
  employeeCount: {
    type: String
  },
  website: {
    type: String
  },
  interviewProcess: {
    totalRounds: {
      type: Number,
      required: true
    },
    rounds: [{
      roundNumber: Number,
      roundName: String,
      roundType: {
        type: String,
        enum: ['aptitude', 'coding', 'technical', 'hr', 'managerial', 'system-design']
      },
      description: String,
      duration: String,
      difficulty: {
        type: String,
        enum: ['easy', 'medium', 'hard']
      },
      topics: [String],
      tips: [String]
    }]
  },
  commonQuestions: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Question'
  }],
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    default: 'medium'
  },
  averageSalary: {
    type: String
  },
  hiringStatus: {
    type: String,
    enum: ['actively hiring', 'seasonal', 'on hold'],
    default: 'actively hiring'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Company', companySchema);
