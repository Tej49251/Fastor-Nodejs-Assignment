// controllers/employeeController.js
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Employee } = require('../models');
require('dotenv').config();

const JWT_SECRET = process.env.JWT_SECRET;

// POST /api/employees/register
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    // 1. Check if employee already exists
    const existingEmployee = await Employee.findOne({ where: { email } });
    if (existingEmployee) {
      return res.status(400).json({ message: 'Employee with this email already exists.' });
    }

    // 2. Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 3. Create new employee
    const employee = await Employee.create({
      name,
      email,
      password: hashedPassword,
    });

    // Optional: Generate a token on registration
    const token = jwt.sign({ id: employee.id }, JWT_SECRET, { expiresIn: '1h' });

    res.status(201).json({ 
        message: 'Employee registered successfully', 
        token, 
        employee: { id: employee.id, name: employee.name, email: employee.email }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Registration failed.', error: error.message });
  }
};

// POST /api/employees/login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // 1. Find the employee
    const employee = await Employee.findOne({ where: { email } });
    if (!employee) {
      return res.status(404).json({ message: 'Invalid credentials.' });
    }

    // 2. Compare passwords
    const isMatch = await bcrypt.compare(password, employee.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    // 3. Generate JWT token
    const token = jwt.sign({ id: employee.id }, JWT_SECRET, { expiresIn: '1h' });

    res.status(200).json({ 
        message: 'Login successful', 
        token,
        employee: { id: employee.id, name: employee.name, email: employee.email }
    });
    
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Login failed.', error: error.message });
  }
};