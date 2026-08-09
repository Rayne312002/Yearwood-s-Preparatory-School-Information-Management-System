const express = require('express');
const router = express.Router();
const { login, register, forgotPassword } = require('../controllers/authController');

router.post('/api/login', login);
router.post('/api/register', register);
router.post('/api/forgot-password', forgotPassword);

module.exports = router;