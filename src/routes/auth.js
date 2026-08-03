const express = require('express');
const router = express.Router();

// Import controller functions
const {
  signup,
  login,
  forgotPassword
} = require('../controllers/authController');

// Signup route
router.post('/signup', signup);

// Login route
router.post('/login', login);

// Forgot password route
router.post('/forgot-password', forgotPassword);

module.exports = router;
