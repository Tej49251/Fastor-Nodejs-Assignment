// JWT authentication middleware
// middlewares/auth.js
const jwt = require('jsonwebtoken');
require('dotenv').config();
const { Employee } = require('../models');

const auth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');

    if (!token) {
      return res.status(401).json({ message: 'Authentication required. No token provided.' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Check if the user still exists
    const employee = await Employee.findByPk(decoded.id);

    if (!employee) {
        return res.status(401).json({ message: 'Invalid token. User not found.' });
    }

    // Attach employee ID for use in controllers
    req.user = employee.id;
    next();
  } catch (error) {
    console.error("JWT Auth Error:", error.message);
    res.status(401).json({ message: 'Not authorized to access this resource. Invalid or expired token.' });
  }
};

module.exports = auth;