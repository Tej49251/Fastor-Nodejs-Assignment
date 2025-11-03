// Main application file
// server.js
const express = require('express');
const dotenv = require('dotenv');
const db = require('./models');

// Load environment variables from .env file
dotenv.config();

const employeeRoutes = require('./routes/employeeRoutes');
const enquiryRoutes = require('./routes/enquiryRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json()); // To parse JSON bodies

// Routes
app.use('/api/employees', employeeRoutes);
app.use('/api/enquiries', enquiryRoutes);

// Database Sync and Server Start
db.sequelize.sync({ alter: true }) // `alter: true` checks the current state of the table in the database and makes the necessary changes
  .then(() => {
    console.log('✅ Database synchronized.');
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ Failed to sync database:', err);
  });