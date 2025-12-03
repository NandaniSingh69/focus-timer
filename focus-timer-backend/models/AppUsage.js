const mongoose = require('mongoose');

const appUsageSchema = new mongoose.Schema({
  appName: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['productive', 'distracting', 'others'],
    default: 'others'
  },
  timeSpent: {
    type: Number, // in seconds
    required: true
  },
  sessionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Session',
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('AppUsage', appUsageSchema);
