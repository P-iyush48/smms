// errorHandler.js
// One central place that catches every error in the app.
// Express knows this is an error handler because it has 4 parameters.

const { sendError } = require('../utils/apiResponse');

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  // Expected errors: show the real message.
  // Unexpected errors: hide details from users and log them on the server.
  const isExpectedError = err.isOperational === true;
  const message = isExpectedError ? err.message : 'Internal server error';

  if (!isExpectedError) {
    console.error('Unexpected error:', err);
  }

  return sendError(res, message, statusCode);
};

module.exports = errorHandler;