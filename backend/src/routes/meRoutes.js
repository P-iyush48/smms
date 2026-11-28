// meRoutes.js
// Temporary test routes that prove the protect and authorize middleware work.

const express = require('express');
const { protect, authorize } = require('../middleware/authMiddleware');
const { sendSuccess } = require('../utils/apiResponse');

const router = express.Router();

// Any logged-in, verified user
router.get('/', protect, (req, res) => {
  sendSuccess(res, { id: req.user._id, email: req.user.email, role: req.user.role }, 'You are logged in.');
});

// Only admins
router.get('/admin-only', protect, authorize('admin'), (req, res) => {
  sendSuccess(res, null, 'Welcome, admin.');
});

module.exports = router;