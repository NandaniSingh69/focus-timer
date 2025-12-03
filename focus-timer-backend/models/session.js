const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema({
  startTime: {
    type: Date,
    required: true
  },
  endTime: {
    type: Date,
    required: true
  },
  totalFocusTime: {
    type: Number, // in seconds
    required: true
  },
  productiveTime: {
    type: Number,
    default: 0
  },
  distractingTime: {
    type: Number,
    default: 0
  },
  sessionName: {
    type: String,
    default: 'Focus session'
  },
  notes: {
    type: String,
    default: ''
  },
  tags: [{
    type: String
  }],
  isCompleted: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Session', sessionSchema);
