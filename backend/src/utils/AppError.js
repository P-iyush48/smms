// AppError.js
// A custom error for problems we expect, such as "email already exists."
// It carries an HTTP status code and an optional list of field errors.

class AppError extends Error {
  constructor(message, statusCode = 500, errors = null) {
    super(message);
    this.statusCode = statusCode;
    this.errors = errors;
    this.isOperational = true; // Expected error: safe to show the message to the user
  }
}

module.exports = AppError;