const express = require('express');
const cors = require('cors');
require('dotenv').config();
console.log("Loaded Mongo URI:", process.env.MONGO_URI);

const connectDB = require('./config/db');

const salesRoutes = require('./routes/sales');

const app = express();
const PORT = process.env.PORT || 3000;

// Connect to MongoDB BEFORE server starts
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/sales', salesRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});

module.exports = app;
