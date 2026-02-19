const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true
  },
  hintQuestions: [
    {
      question: { type: String, required: true },
      answer: { type: String, required: true } // This will be hashed
    }
  ],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Hash password and hint answers before saving
userSchema.pre('save', async function(next) {
  if (this.isModified('password')) {
    this.password = await bcrypt.hash(this.password, 10);
  }
  
  for (let hint of this.hintQuestions) {
    if (this.isModified('hintQuestions')) {
      // Note: In a real app, we'd check which specific hint was modified
      // For simplicity, we hash if the array is modified
      if (!hint.answer.startsWith('$2a$')) { // Basic check if already hashed
        hint.answer = await bcrypt.hash(hint.answer, 10);
      }
    }
  }
  next();
});

module.exports = mongoose.model('User', userSchema);
