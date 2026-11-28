// healthService.js
// Functions that talk to the health-check endpoint.

import api from './api';

// Returns the response body: { success, message, data }
export const getServerHealth = async () => {
  const response = await api.get('/health');
  return response.data;
};