const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db');
const sessionRoutes = require('./routes/sessionRoutes');
const appRoutes = require('./routes/appRoutes');
const statsRoutes = require('./routes/statsRoutes'); // Add this

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api', sessionRoutes);
app.use('/api', appRoutes);
app.use('/api', statsRoutes); // Add this

// Test route
app.get('/api/test', (req, res) => {
  res.json({ message: 'Backend is working! 🚀' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
