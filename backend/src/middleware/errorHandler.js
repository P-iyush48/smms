// errorHandler.js
// One central place that catches every error in the app.
// Express recognizes it as an error handler because it has 4 parameters.

const { sendError } = require('../utils/apiResponse');

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  // MongoDB duplicate key error (for example, a repeated email)
  if (err.code === 11000) {
    return sendError(res, 'This value is already in use.', 409);
  }

  const statusCode = err.statusCode || 500;
  const isExpectedError = err.isOperational === true;
  const message = isExpectedError ? err.message : 'Internal server error';

  if (!isExpectedError) {
    console.error('Unexpected error:', err);
  }

  return sendError(res, message, statusCode, err.errors || null);
};

module.exports = errorHandler;