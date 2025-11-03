// API routes for /api/employees
// routes/employeeRoutes.js

const express = require('express');
const router = express.Router();
const employeeController = require('../controllers/employeeController');

/**
 * @route POST /api/employees/register
 * @desc Register a new employee (counselor)
 * @access Public
 */
router.post('/register', employeeController.register);

/**
 * @route POST /api/employees/login
 * @desc Authenticate an employee and return a JWT token
 * @access Public
 */
router.post('/login', employeeController.login);

// CRUCIAL: Exports the router object for use in server.js
module.exports = router;