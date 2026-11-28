// authService.js
// Functions for every auth endpoint. Pages call these instead of Axios directly.

import api from './api';

export const registerUser = async (formData) => {
  const response = await api.post('/auth/register', formData);
  return response.data;
};

export const verifyOtp = async (email, otp) => {
  const response = await api.post('/auth/verify-otp', { email, otp });
  return response.data;
};

export const resendOtp = async (email) => {
  const response = await api.post('/auth/resend-otp', { email });
  return response.data;
};

export const loginUser = async (email, password, rememberMe) => {
  const response = await api.post('/auth/login', { email, password, rememberMe });
  return response.data;
};

export const forgotPassword = async (email) => {
  const response = await api.post('/auth/forgot-password', { email });
  return response.data;
};

export const resetPassword = async (token, password, confirmPassword) => {
  const response = await api.post('/auth/reset-password', {
    token,
    password,
    confirmPassword,
  });
  return response.data;
};