const mongoose = require('mongoose');

const mealPlanSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
    // Remove unique: true constraint
  },
  dietType: {
    type: String,
    required: true,
    enum: ['vegan', 'pescetarian', 'ovo_vegetarian', 'lacto_vegetarian', 'ovo_lacto_vegetarian', 'anything']
  },
  meals: [{
    day: String,
    date: String, // Change to String to match what your frontend is sending
    meals: {
      breakfast: {
        name: String,
        calories: Number,
        time: Number,
        img: String,
        region: String,
        recipeId: String
      },
      lunch: {
        name: String,
        calories: Number,
        time: Number,
        img: String,
        region: String,
        recipeId: String
      },
      dinner: {
        name: String,
        calories: Number,
        time: Number,
        img: String,
        region: String,
        recipeId: String
      }
    }
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Add this to handle updates properly
mealPlanSchema.statics.findOneOrCreate = async function(condition, doc) {
  const result = await this.findOne(condition);
  return result || await this.create(doc);
};

module.exports = mongoose.model('MealPlan', mealPlanSchema);