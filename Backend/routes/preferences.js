const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Middleware to protect routes
const auth = require('../middleware/auth');

// Save preferences
// In routes/preferences.js (backend)
router.post('/', auth, async (req, res) => {
    try {
      // Extract the preferences object from the request body
      const preferences = req.body.preferences;
      
      // Validate the preferences
      const { error } = validatePreferences(preferences);
      if (error) return res.status(400).json({ 
        message: error.details[0].message,
        details: error.details 
      });
  
      // Find and update the user
      const user = await User.findByIdAndUpdate(
        req.user._id,
        { preferences: preferences },
        { new: true, runValidators: true }
      );
      
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      
      res.json(user.preferences);
    } catch (error) {
      console.error('Save Error:', {
        userId: req.user?._id,
        payload: req.body,
        error: error.message,
        stack: error.stack
      });
      res.status(500).json({ message: 'Server error' });
    }
  });

const Joi = require('joi');
// preferences.js validation
// In your preferences route validation
const validatePreferences = (data) => {
    const schema = Joi.object({
      diet: Joi.string().valid(
        'Anything', 
        'vegan', 
        'pescetarian', 
        'ovo_vegetarian', 
        'lacto_vegetarian', 
        'ovo_lacto_vegetarian'
      ).required(),
      restrictions: Joi.array().items(Joi.string()).required(),
      metrics: Joi.object({
        gender: Joi.string().valid('male', 'female', 'other').required(),
        weight: Joi.number().min(1).required(),
        height: Joi.number().min(1).required(),
        age: Joi.number().min(1).required(),
        activity: Joi.string().valid(
          'sedentary', 
          'light', 
          'moderate', 
          'active', 
          'athlete'
        ).required()
      }).required(),
      goals: Joi.object({
        goal: Joi.array().items(Joi.string()).min(1).required(),
        action: Joi.array().items(Joi.string()).min(1).required()
      }).required(),
      nutritionGoals: Joi.object({
        calories: Joi.number().required(),
        protein: Joi.number().required(), 
        carbs: Joi.number().required(),
        fat: Joi.number().required()
      }).required(),
      unitPreferences: Joi.object({
        energyUnit: Joi.string().valid('Calories', 'Kilojoules').required(),
        unitSystem: Joi.string().valid('US_Standard', 'Metric').required()
      }).required()
    });
  
    return schema.validate(data);
  };
  
// Get preferences
// router.get('/', auth, async (req, res) => {
//     try {
//       // Use _id instead of userId
//       const user = await User.findById(req.user._id).select('preferences');
      
//       if (!user) {
//         return res.status(404).json({ message: 'User not found' });
//       }
  
//       res.json(user.preferences || {});
//     } catch (error) {
//       console.error('Error fetching preferences:', error);
//       res.status(500).json({ message: 'Server error' });
//     }
//   });


router.get('/', auth, async (req, res) => {
    try {
      const user = await User.findById(req.user._id)
        .select('preferences')
        .lean();
  
      if (!user) return res.status(404).json({ message: 'User not found' });
  
      // Return structured default preferences if none exist
      const defaultPreferences = {
        diet: '',
        restrictions: [],
        metrics: { gender: '', weight: 0, height: 0, age: 0, activity: '' },
        goals: { goal: [], action: [] },
        nutritionGoals: { calories: 0, protein: 0, carbs: 0, fat: 0 },
        unitPreferences: { unitSystem: 'Metric', energyUnit: 'Calories' }
      };
  
      res.json({ ...defaultPreferences, ...user.preferences });
    } catch (error) {
      console.error('Error fetching preferences:', error);
      res.status(500).json({ message: 'Server error' });
    }
  });

module.exports = router;