// authValidator.js
// Checks user input before it reaches the database.
// Each function returns { errors, data }. An empty errors list means the input is valid.

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+?[0-9]{10,15}$/;
const OTP_PATTERN = /^[0-9]{6}$/;

// One shared password rule, used by registration and password reset.
// At least 8 characters, with at least one letter and one number.
const isStrongPassword = (password) => {
  return password.length >= 8 && /[A-Za-z]/.test(password) && /[0-9]/.test(password);
};

const PASSWORD_RULE_MESSAGE =
  'Password must be at least 8 characters and include a letter and a number.';

const normalizeEmail = (value) => String(value || '').trim().toLowerCase();

const validateRegisterInput = (body) => {
  const errors = [];

  const fullName = String(body.fullName || '').trim();
  const email = normalizeEmail(body.email);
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
    errors.push({ field: 'phone', message: 'Phone must be 10 to 15 digits (optional + at the start).' });
  }
  if (!isStrongPassword(password)) {
    errors.push({ field: 'password', message: PASSWORD_RULE_MESSAGE });
  }
  if (password !== confirmPassword) {
    errors.push({ field: 'confirmPassword', message: 'Passwords do not match.' });
  }
  if (body.acceptTerms !== true) {
    errors.push({ field: 'acceptTerms', message: 'You must accept the terms and conditions.' });
  }

  return { errors, data: { fullName, email, phone, password } };
};

const validateOtpInput = (body) => {
  const errors = [];
  const email = normalizeEmail(body.email);
  const otp = String(body.otp || '').trim();

  if (!EMAIL_PATTERN.test(email)) {
    errors.push({ field: 'email', message: 'Please enter a valid email address.' });
  }
  if (!OTP_PATTERN.test(otp)) {
    errors.push({ field: 'otp', message: 'The code must be exactly 6 digits.' });
  }

  return { errors, data: { email, otp } };
};

const validateLoginInput = (body) => {
  const errors = [];
  const email = normalizeEmail(body.email);
  const password = String(body.password || '');

  if (!EMAIL_PATTERN.test(email)) {
    errors.push({ field: 'email', message: 'Please enter a valid email address.' });
  }
  if (!password) {
    errors.push({ field: 'password', message: 'Password is required.' });
  }

  return { errors, data: { email, password, rememberMe: body.rememberMe === true } };
};

const validateForgotInput = (body) => {
  const errors = [];
  const email = normalizeEmail(body.email);

  if (!EMAIL_PATTERN.test(email)) {
    errors.push({ field: 'email', message: 'Please enter a valid email address.' });
  }

  return { errors, data: { email } };
};

const validateResetInput = (body) => {
  const errors = [];
  const token = String(body.token || '').trim();
  const password = String(body.password || '');
  const confirmPassword = String(body.confirmPassword || '');

  if (!token) {
    errors.push({ field: 'token', message: 'Reset token is missing.' });
  }
  if (!isStrongPassword(password)) {
    errors.push({ field: 'password', message: PASSWORD_RULE_MESSAGE });
  }
  if (password !== confirmPassword) {
    errors.push({ field: 'confirmPassword', message: 'Passwords do not match.' });
  }

  return { errors, data: { token, password } };
};

module.exports = {
  validateRegisterInput,
  validateOtpInput,
  validateLoginInput,
  validateForgotInput,
  validateResetInput,
};