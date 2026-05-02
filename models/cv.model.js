const mongoose = require('mongoose');

const cvSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  originalFilename: {
    type: String,
    required: true
  },
  extractedText: {
    type: String,
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model('CV', cvSchema);
