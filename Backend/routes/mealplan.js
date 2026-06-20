const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const MealPlan = require('../models/mealplan');
const User = require('../models/User');

// Get current meal plan
// Get current meal plan
router.get('/', auth, async (req, res) => {
    try {
      const mealPlan = await MealPlan.findOne({ user: req.user._id });
      
      // Return empty array if no meal plan exists
      if (!mealPlan || !mealPlan.meals || mealPlan.meals.length === 0) {
        console.log('No meal plan found for user', req.user._id);
        return res.json([]);
      }
      
      console.log(`Found meal plan with ${mealPlan.meals.length} days for user ${req.user._id}`);
      res.json(mealPlan.meals);
    } catch (error) {
      console.error('Error fetching meal plan:', error);
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  });

// Save new meal plan
router.post('/', auth, async (req, res) => {
    try {
      console.log('Received meal plan data:', JSON.stringify(req.body, null, 2));
      const { dietType, meals } = req.body;
  
      // Add extra validation
      if (!dietType) {
        return res.status(400).json({ message: 'dietType is required' });
      }
      
      if (!Array.isArray(meals) || meals.length === 0) {
        return res.status(400).json({ message: 'meals must be a non-empty array' });
      }
  
      // First, delete any existing meal plan for this user
      await MealPlan.deleteOne({ user: req.user._id });
  
      // Then create a new one
      const mealPlan = new MealPlan({
        user: req.user._id,
        dietType,
        meals
      });
      
      await mealPlan.save();
      console.log(`Meal plan saved successfully for user ${req.user._id}`);
      res.status(201).json(mealPlan.meals);
    } catch (error) {
      console.error('Error saving meal plan:', error);
      res.status(500).json({ 
        message: 'Server error', 
        error: error.message,
        stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
      });
    }
  });
  function transformMealData(apiData) {
    if (!apiData?.meal_plan) {
      console.error('Missing meal_plan in API response');
      return [];
    }
  
    try {
      return Object.entries(apiData.meal_plan).map(([dayKey, meals], index) => ({
        day: dayKey,
        date: new Date(Date.now() + index * 86400000).toISOString().split('T')[0],
        meals: {
          breakfast: {
            name: meals.Breakfast?.Recipe_title || 'Meal not available',
            calories: parseFloat(meals.Breakfast?.Calories) || 0,
            time: parseInt(meals.Breakfast?.total_time) || 0,
            img: meals.Breakfast?.img_url || 'https://via.placeholder.com/300x200',
            region: meals.Breakfast?.Region || 'Unknown',
            recipeId: meals.Breakfast?.Recipe_id || ''
          },
          lunch: {
            name: meals.Lunch?.Recipe_title || 'Meal not available',
            calories: parseFloat(meals.Lunch?.Calories) || 0,
            time: parseInt(meals.Lunch?.total_time) || 0,
            img: meals.Lunch?.img_url || 'https://via.placeholder.com/300x200',
            region: meals.Lunch?.Region || 'Unknown',
            recipeId: meals.Lunch?.Recipe_id || ''
          },
          dinner: {
            name: meals.Dinner?.Recipe_title || 'Meal not available',
            calories: parseFloat(meals.Dinner?.Calories) || 0,
            time: parseInt(meals.Dinner?.total_time) || 0,
            img: meals.Dinner?.img_url || 'https://via.placeholder.com/300x200',
            region: meals.Dinner?.Region || 'Unknown',
            recipeId: meals.Dinner?.Recipe_id || ''
          }
        }
      }));
    } catch (error) {
      console.error('Transformation error:', error);
      return [];
    }
  }

  // In routes/mealplan.js
  router.post('/regenerate', auth, async (req, res) => {
    try {
      console.log('Regenerating meal plan based on updated preferences');
      
      // Fetch current user preferences
      const user = await User.findById(req.user._id).select('preferences');
      if (!user) return res.status(404).json({ message: 'User not found' });
      
      const dietType = user.preferences.diet?.toLowerCase() || 'anything';
      const caloriesPerDay = user.preferences.nutritionGoals?.calories || 2000;
      
      console.log(`Requesting new meal plan with diet: ${dietType}, calories: ${caloriesPerDay}`);
      
      // Call the external API
      const mealResponse = await fetch('http://192.168.1.92:3005/api/meal-plan', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${req.headers.authorization.split(' ')[1]}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          diet_type: dietType,
          calories_per_day: caloriesPerDay,
          days: 7
        })
      });
  
      if (!mealResponse.ok) {
        const errorText = await mealResponse.text();
        console.error('External API Error:', errorText);
        throw new Error(`Failed to generate meal plan: ${errorText || 'Unknown error'}`);
      }
  
      const mealData = await mealResponse.json();
      console.log('External API Response received');
  
      if (!mealData.data) {
        throw new Error('Invalid response from meal plan API');
      }
  
      // Transform the meal data (reuse the function from Dashboard component)
      const transformed = transformMealData(mealData.data);
      
      if (transformed.length === 0) {
        throw new Error('Failed to transform meal data');
      }
  
      // Delete any existing meal plan for this user
      await MealPlan.deleteOne({ user: req.user._id });
  
      // Create a new meal plan
      const mealPlan = new MealPlan({
        user: req.user._id,
        dietType,
        meals: transformed
      });
      
      await mealPlan.save();
      console.log(`New meal plan generated and saved for user ${req.user._id}`);
      
      res.status(200).json({ 
        message: 'Meal plan regenerated successfully',
        meals: mealPlan.meals
      });
    } catch (error) {
      console.error('Error regenerating meal plan:', error);
      res.status(500).json({ 
        message: 'Failed to regenerate meal plan', 
        error: error.message 
      });
    }
  });
  
  // Helper function to transform meal data (copied from Dashboard component)
 

// Update single meal
router.patch('/:dayIndex/:mealType', auth, async (req, res) => {
  try {
    const { dayIndex, mealType } = req.params;
    const newMeal = req.body;

    const mealPlan = await MealPlan.findOne({ user: req.user._id });
    if (!mealPlan) return res.status(404).json({ message: 'Meal plan not found' });

    mealPlan.meals[dayIndex].meals[mealType] = newMeal;
    await mealPlan.save();
    
    res.json(mealPlan.meals);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;