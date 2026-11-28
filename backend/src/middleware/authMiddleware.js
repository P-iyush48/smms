// authMiddleware.js
// Two guards for private routes:
// protect: the user must send a valid login token.
// authorize: the logged-in user must have one of the allowed roles.

const jwt = require('jsonwebtoken');
const env = require('../config/env');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');

// Expects the header: Authorization: Bearer <token>
const protect = asyncHandler(async (req, res, next) => {
  const authHeader = req.headers.authorization || '';

  if (!authHeader.startsWith('Bearer ')) {
    throw new AppError('Please log in to continue.', 401);
  }

  const token = authHeader.split(' ')[1];

  let payload;
  try {
    payload = jwt.verify(token, env.JWT_SECRET);
  } catch (error) {
    throw new AppError('Your session has expired. Please log in again.', 401);
  }

  // Load the user from the database. The role comes from the database,
  // not from the token, so a role change takes effect immediately.
  const user = await User.findById(payload.id);
  if (!user || !user.isVerified) {
    throw new AppError('Please log in to continue.', 401);
  }

  req.user = user;
  next();
});

// Usage: router.get('/', protect, authorize('admin', 'manager'), controller)
const authorize = (...allowedRoles) => (req, res, next) => {
  if (!req.user || !allowedRoles.includes(req.user.role)) {
    return next(new AppError('You do not have permission to do this.', 403));
  }
  next();
};

module.exports = { protect, authorize };