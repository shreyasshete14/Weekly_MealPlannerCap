const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Import routes
const authRoutes = require('./routes/auth');
const preferenceRoutes = require('./routes/preferences');
const auth = require('./middleware/auth');
const mealPlanRoutes = require('./routes/mealplan');



// Initialize app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());


// Database Connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
 
})
.then(() => console.log('✅ MongoDB Connected'))
.catch(err => console.error('❌ Connection Error:', err));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/preferences', auth, preferenceRoutes); // Auth middleware is now inside the router
app.use('/api/mealplan', auth, mealPlanRoutes);


// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something broke!' });
});

// Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));