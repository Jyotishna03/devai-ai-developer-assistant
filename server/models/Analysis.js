const mongoose = require('mongoose');

const analysisSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['review', 'testgen', 'docsgen', 'debug'],
    required: true
  },
  language: {
    type: String,
    default: 'unspecified'
  },
  input: {
    type: String,
    required: true
  },
  errorMessage: {
    type: String
  },
  result: {
    type: String,
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Analysis', analysisSchema);