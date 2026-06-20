const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');



const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Invalid email']
  },
  password: {
    type: String,
    required: true,
    minlength: 8
  },
  username: {
    type: String,
    unique: true,
    sparse: true,
    trim: true
  },
  preferences: {
    diet: { type: String },
    restrictions: [String],
    metrics: {
      gender: String,
      weight: Number,
      height: Number,
      age: Number,
      activity: String,
      bmi: Number,
      bmr: Number
    },
    goals: {
      goal: [String],
      action: [String]
    },
    nutritionGoals: {
      calories: Number,
      protein: Number,
      carbs: Number,
      fat: Number
    },
    unitPreferences: {
      unitSystem: String,
      energyUnit: String
    }
  }
}, { timestamps: true });

// Password hashing middleware
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Password validation method
userSchema.methods.validatePassword = async function(password) {
  return await bcrypt.compare(password, this.password);
};



module.exports = mongoose.model('User', userSchema);