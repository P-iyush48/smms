// asyncHandler.js
// Wraps an async controller so any thrown error is sent to the error handler.
// This saves writing try/catch in every controller.

const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;