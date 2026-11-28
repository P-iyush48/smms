// notFound.js
// If a request reaches this point, no route matched the URL.
// We pass an error to the error handler so the response format stays consistent.

const AppError = require('../utils/AppError');

const notFound = (req, res, next) => {
  next(new AppError(`Route not found: ${req.originalUrl}`, 404));
};

module.exports = notFound;