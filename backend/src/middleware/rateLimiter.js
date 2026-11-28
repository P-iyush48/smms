// rateLimiter.js
// Limits repeated requests to sensitive auth endpoints.
// Example: at most 20 requests per IP address every 15 minutes.

const rateLimit = require('express-rate-limit');

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 20,                // maximum requests in that window
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many attempts. Please try again in 15 minutes.',
    errors: null,
  },
});

module.exports = { authLimiter };