// AppError.js
// A custom error type for problems we expect to happen,
// such as "user not found" or "invalid input."
// It carries an HTTP status code (like 404 or 400).

class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
    // isOperational = true means "this is an expected error, safe to show the message."
    this.isOperational = true;
  }
}

module.exports = AppError;