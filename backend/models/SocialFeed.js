import mongoose from 'mongoose';

const socialFeedSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  content: {
    type: String,
    required: true
  },
  platform: {
    type: String,
    enum: ['linkedin', 'reddit', 'quora', 'glassdoor', 'other'],
    required: true
  },
  platformUrl: {
    type: String,
    required: true
  },
  company: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Company'
  },
  companyName: {
    type: String,
    required: true
  },
  author: {
    name: String,
    profileUrl: String,
    avatar: String
  },
  category: {
    type: String,
    enum: ['experience', 'tips', 'salary', 'culture', 'interview', 'offer'],
    required: true
  },
  sentiment: {
    type: String,
    enum: ['positive', 'neutral', 'negative'],
    default: 'neutral'
  },
  tags: [String],
  upvotes: {
    type: Number,
    default: 0
  },
  featured: {
    type: Boolean,
    default: false
  },
  postedDate: {
    type: Date,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('SocialFeed', socialFeedSchema);
