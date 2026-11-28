// authValidator.js
// Checks user input for registration and OTP verification.
// Each function returns a list of errors (empty list means the input is valid).

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+?[0-9]{10,15}$/;
const OTP_PATTERN = /^[0-9]{6}$/;

const validateRegisterInput = (body) => {
  const errors = [];

  const fullName = String(body.fullName || '').trim();
  const email = String(body.email || '').trim().toLowerCase();
  const phone = String(body.phone || '').replace(/[\s-]/g, '');
  const password = String(body.password || '');
  const confirmPassword = String(body.confirmPassword || '');

  if (fullName.length < 2 || fullName.length > 100) {
    errors.push({ field: 'fullName', message: 'Full name must be 2 to 100 characters.' });
  }

  if (!EMAIL_PATTERN.test(email)) {
    errors.push({ field: 'email', message: 'Please enter a valid email address.' });
  }

  if (!PHONE_PATTERN.test(phone)) {
    errors.push({ field: 'phone', message: 'Phone must be 10 digits.' });
  }

  // At least 8 characters, with at least one letter and one number
  if (password.length < 8 || !/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) {
    errors.push({
      field: 'password',
      message: 'Password must be at least 8 characters and include a letter and a number.',
    });
  }

  if (password !== confirmPassword) {
    errors.push({ field: 'confirmPassword', message: 'Passwords do not match.' });
  }

  if (body.acceptTerms !== true) {
    errors.push({ field: 'acceptTerms', message: 'You must accept the terms and conditions.' });
  }

  return {
    errors,
    data: { fullName, email, phone, password },
  };
};

const validateOtpInput = (body) => {
  const errors = [];

  const email = String(body.email || '').trim().toLowerCase();
  const otp = String(body.otp || '').trim();

  if (!EMAIL_PATTERN.test(email)) {
    errors.push({ field: 'email', message: 'Please enter a valid email address.' });
  }

  if (!OTP_PATTERN.test(otp)) {
    errors.push({ field: 'otp', message: 'The code must be exactly 6 digits.' });
  }

  return {
    errors,
    data: { email, otp },
  };
};

module.exports = { validateRegisterInput, validateOtpInput };