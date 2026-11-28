// authRoutes.js
// URL definitions for authentication.
// The rate limiter runs before each controller.

const express = require('express');
const { register, verifyOtp, resendOtp } = require('../controllers/authController');
const { authLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

// Final URLs start with /api/auth
router.post('/register', authLimiter, register);
router.post('/verify-otp', authLimiter, verifyOtp);
router.post('/resend-otp', authLimiter, resendOtp);

module.exports = router;