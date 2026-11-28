// apiResponse.js
// Every API response has the same structure:
// Success: { success: true,  message: "...", data: {...} }
// Error:   { success: false, message: "...", errors: [...] }

const sendSuccess = (res, data = null, message = 'Success', statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

const sendError = (res, message = 'Something went wrong', statusCode = 500, errors = null) => {
  return res.status(statusCode).json({
    success: false,
    message,
    errors,
  });
};

module.exports = { sendSuccess, sendError };