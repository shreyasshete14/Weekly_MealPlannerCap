// const express = require('express');
// const bcrypt = require('bcryptjs');
// const jwt = require('jsonwebtoken');
// const User = require('../models/User');
// const router = express.Router();

// // Signup

// router.post('/signup', async (req, res) => {
//     try {
//       const { email, password, username } = req.body; // Add username destructuring
  
//       // Basic validation
//       if (!email || !password) {
//         return res.status(400).json({ message: 'Email and password are required' });
//       }
  
//       // Check if email exists
//       const existingUser = await User.findOne({ email });
//       if (existingUser) {
//         return res.status(400).json({ message: 'Email already in use' });
//       }
  
//       // Hash password
//       const hashedPassword = await bcrypt.hash(password, 12);
  
//       // Create user - only include username if provided
//       const userData = {
//         email,
//         password: hashedPassword
//       };
      
//       if (username) {
//         userData.username = username;
//       }
  
//       const user = new User(userData);
//       await user.save();
  
//       // Create token
//       const token = jwt.sign(
//         { userId: user._id },
//         process.env.JWT_SECRET,
//         { expiresIn: '1h' }
//       );
  
//       res.status(201).json({
//         token,
//         userId: user._id
//       });
  
//     } catch (error) {
//       console.error('Signup error:', error);
      
//       // Handle duplicate username error specifically
//       if (error.code === 11000 && error.keyPattern?.username) {
//         return res.status(400).json({ message: 'Username already taken' });
//       }
      
//       res.status(500).json({ message: 'Server error during signup' });
//     }
//   });

// // Login
// // In your server's auth routes (routes/auth.js)
// router.post('/login', async (req, res) => {
//     try {
//       const { email, password } = req.body;
      
//       // Normalize and trim inputs
//       const normalizedEmail = email.trim().toLowerCase();
//       const trimmedPassword = password.trim(); // Critical fix
  
//       // Debug logging
//       console.log(`Login attempt for: ${normalizedEmail}`);
//       console.log(`Password length: ${trimmedPassword.length}`);
  
//       // Find user by exact email match
//       const user = await User.findOne({ email: normalizedEmail });
  
//       if (!user) {
//         console.log('User not found');
//         return res.status(401).json({ 
//           message: 'Invalid credentials',
//           code: 'INVALID_CREDENTIALS'
//         });
//       }
  
//       // Debug logging
//       console.log(`Stored hash: ${user.password}`);
//       console.log(`Input password: ${trimmedPassword}`);
  
//       // Compare passwords
//       const isValid = await bcrypt.compare(trimmedPassword, user.password);
//       console.log(`Password match: ${isValid}`);
  
//       if (!isValid) {
//         return res.status(401).json({
//           message: 'Invalid credentials',
//           code: 'INVALID_CREDENTIALS'
//         });
//       }
  
//       // Create token
//       const token = jwt.sign(
//         { userId: user._id },
//         process.env.JWT_SECRET,
//         { expiresIn: '7d' }
//       );
  
//       res.json({
//         token,
//         userId: user._id,
//         username: user.username,
//         redirectTo: '/dashboard'
//       });
  
//     } catch (error) {
//       console.error('Login error:', error);
//       res.status(500).json({ 
//         message: 'Server error during login',
//         error: error.message 
//       });
//     }
//   });
// module.exports = router;





const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const auth = require('../middleware/auth');
const User = require('../models/User');
const router = express.Router();

// Helper function for email validation
const isValidEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

// Signup endpoint
router.post('/signup', async (req, res) => {
  try {
    const { email, password, username } = req.body;

    // Validate inputs
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ message: 'Invalid email format' });
    }

    if (password.length < 8) {
      return res.status(400).json({ message: 'Password must be at least 8 characters' });
    }

    // Normalize and trim inputs
    const normalizedEmail = email.trim().toLowerCase();
    const trimmedPassword = password.trim();

    // Check if email exists
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already in use' });
    }

    // Hash password with consistent salt rounds
    const hashedPassword = await bcrypt.hash(trimmedPassword, 12);

    // Create user
    const userData = {
        email: normalizedEmail,
        password: trimmedPassword  // Pass the plain password, middleware will hash it
      };
    
      if (username) {
        userData.username = username.trim();
      }
  
      const user = new User(userData);
      await user.save();

    // Create token
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    return res.status(201).json({
      token,
      userId: user._id,
      email: user.email,
      username: user.username
    });

  } catch (error) {
    console.error('Signup error:', error);
    
    if (error.code === 11000) {
      if (error.keyPattern?.username) {
        return res.status(400).json({ message: 'Username already taken' });
      }
      return res.status(400).json({ message: 'Duplicate key error' });
    }
    
    return res.status(500).json({ message: 'Server error during signup' });
  }
});

// Login endpoint
// In your auth route for login
router.post('/login', async (req, res) => {
    try {
      const { email, password } = req.body;
  
      // Validate inputs
      if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
      }
  
      // Normalize and trim inputs
      const normalizedEmail = email.trim().toLowerCase();
      const trimmedPassword = password.trim();
  
      console.log(`Login attempt for: ${normalizedEmail}`);
      console.log(`Password length: ${trimmedPassword.length}`);
  
      // Find user by exact email match
      const user = await User.findOne({ email: normalizedEmail });
      if (!user) {
        console.log('User not found');
        return res.status(401).json({ 
          message: 'Invalid credentials',
          code: 'INVALID_CREDENTIALS'
        });
      }
  
      // Use the validatePassword method from your schema instead
      const isValid = await user.validatePassword(trimmedPassword);
      console.log(`Password match: ${isValid}`);
  
      if (!isValid) {
        return res.status(401).json({
          message: 'Invalid credentials',
          code: 'INVALID_CREDENTIALS'
        });
      }
  
      // Rest of your login logic...
      const token = jwt.sign(
        { userId: user._id },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
      );
  
      return res.json({
        token,
        userId: user._id,
        username: user.username,
        email: user.email,
        redirectTo: '/dashboard'
      });
  
    } catch (error) {
      console.error('Login error:', error);
      return res.status(500).json({ 
        message: 'Server error during login',
        error: error.message 
      });
    }
  });

  router.get('/verify', auth, async (req, res) => {
    try {
      const user = await User.findById(req.user.userId)
        .select('-password -__v');
        
      if (!user) return res.status(404).json({ message: 'User not found' });
      
      res.json({
        userId: user._id,
        email: user.email,
        username: user.username,
        preferences: user.preferences
      });
    } catch (error) {
      res.status(500).json({ message: 'Server error' });
    }
  });

module.exports = router;

