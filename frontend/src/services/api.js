// api.js
// One shared Axios client for the whole app.
// If the backend address changes, you only edit this file (or the .env file).

import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 10000, // Give up after 10 seconds
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;