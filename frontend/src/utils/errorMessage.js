// errorMessage.js
// Helpers for reading errors that come back from the backend.

// Returns the main message, such as "Invalid email or password."
export const getErrorMessage = (error) => {
  if (error.response && error.response.data && error.response.data.message) {
    return error.response.data.message;
  }
  if (error.code === 'ECONNABORTED') {
    return 'The request timed out. Please try again.';
  }
  return 'Could not reach the server. Check your connection and try again.';
};

// Converts backend errors like [{ field: 'email', message: '...' }]
// into an object like { email: '...' } that forms can use.
export const getFieldErrors = (error) => {
  const list = error.response?.data?.errors;
  if (!Array.isArray(list)) return {};

  return list.reduce((acc, item) => {
    acc[item.field] = item.message;
    return acc;
  }, {});
};