// authController.js
// Business logic for registration, email verification, login, and password reset.

const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/apiResponse');
const { generateSixDigitOtp, hashValue } = require('../utils/security');
const { sendOtpEmail, sendPasswordResetEmail } = require('../servies/emailService');
const {
  validateRegisterInput,
  validateOtpInput,
  validateLoginInput,
  validateForgotInput,
  validateResetInput,
} = require('../validators/authValidator');
const env = require('../config/env');

const OTP_MAX_ATTEMPTS = 5;
const RESET_TOKEN_MINUTES = 15;

// Safe user data for API responses. Never includes passwordHash or codes.
const toPublicUser = (user) => ({
  id: user._id,
  fullName: user.fullName,
  email: user.email,
  phone: user.phone,
  role: user.role,
  isVerified: user.isVerified,
});

// Creates a signed login token. The token contains the user id, not the password.
const signToken = (user, expiresIn) => {
  return jwt.sign({ id: user._id.toString() }, env.JWT_SECRET, { expiresIn });
};

// Creates a new OTP, saves only its hash, and emails the code.
const issueOtp = async (userId, email, fullName) => {
  const otpCode = generateSixDigitOtp();
  const expiresAt = new Date(Date.now() + env.OTP_EXPIRES_MINUTES * 60 * 1000);

  await User.updateOne(
    { _id: userId },
    {
      $set: {
        otpHash: hashValue(otpCode),
        otpExpiresAt: expiresAt,
        otpAttempts: 0,
      },
    }
  );

  await sendOtpEmail(email, fullName, otpCode);
};

// POST /api/auth/register
const register = asyncHandler(async (req, res) => {
  const { errors, data } = validateRegisterInput(req.body);
  if (errors.length > 0) {
    throw new AppError('Please fix the highlighted fields.', 400, errors);
  }

  const existingUser = await User.findOne({ email: data.email });
  if (existingUser) {
    throw new AppError('An account with this email already exists.', 409);
  }

  const passwordHash = await bcrypt.hash(data.password, 10);

  // SECURITY: "role" is never read from req.body.
  // Public registration always creates an employee.
  const user = await User.create({
    fullName: data.fullName,
    email: data.email,
    phone: data.phone,
    passwordHash,
    termsAcceptedAt: new Date(),
  });

  try {
    await issueOtp(user._id, user.email, user.fullName);
  } catch (emailError) {
    console.error('Failed to send OTP email:', emailError.message);
    throw new AppError(
      'Account created, but the verification email could not be sent. Please use "Resend code".',
      502
    );
  }

  return sendSuccess(
    res,
    { email: user.email },
    'Account created. Check your email for the verification code.',
    201
  );
});

// POST /api/auth/verify-otp
const verifyOtp = asyncHandler(async (req, res) => {
  const { errors, data } = validateOtpInput(req.body);
  if (errors.length > 0) {
    throw new AppError('Please check the code and try again.', 400, errors);
  }

  const user = await User.findOne({ email: data.email }).select(
    '+otpHash +otpExpiresAt +otpAttempts'
  );

  if (!user) {
    throw new AppError('Invalid email or code.', 400);
  }

  if (user.isVerified) {
    return sendSuccess(res, null, 'Your account is already verified. You can log in.');
  }

  if (!user.otpHash || !user.otpExpiresAt || user.otpExpiresAt < new Date()) {
    throw new AppError('This code has expired. Please request a new one.', 400);
  }

  if (user.otpAttempts >= OTP_MAX_ATTEMPTS) {
    throw new AppError('Too many wrong attempts. Please request a new code.', 429);
  }

  if (hashValue(data.otp) !== user.otpHash) {
    await User.updateOne({ _id: user._id }, { $inc: { otpAttempts: 1 } });
    throw new AppError('Invalid email or code.', 400);
  }

  await User.updateOne(
    { _id: user._id },
    {
      $set: { isVerified: true },
      $unset: { otpHash: 1, otpExpiresAt: 1, otpAttempts: 1 },
    }
  );

  return sendSuccess(res, null, 'Email verified. You can now log in.');
});

// POST /api/auth/resend-otp
const resendOtp = asyncHandler(async (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  const user = await User.findOne({ email });

  // Only unverified accounts get a new code. The response is the same either way.
  if (user && !user.isVerified) {
    await issueOtp(user._id, user.email, user.fullName);
  }

  return sendSuccess(
    res,
    null,
    'If an unverified account exists for this email, a new code has been sent.'
  );
});

// POST /api/auth/login
const login = asyncHandler(async (req, res) => {
  const { errors, data } = validateLoginInput(req.body);
  if (errors.length > 0) {
    throw new AppError('Please check your login details.', 400, errors);
  }

  // passwordHash is hidden by default, so we ask for it explicitly.
  const user = await User.findOne({ email: data.email }).select('+passwordHash');

  // Same message for a wrong email and a wrong password.
  const passwordMatches = user
    ? await bcrypt.compare(data.password, user.passwordHash)
    : false;

  if (!user || !passwordMatches) {
    throw new AppError('Invalid email or password.', 401);
  }

  if (!user.isVerified) {
    throw new AppError('Please verify your email before logging in.', 403);
  }

  // "Remember me" gives a longer-lasting login.
  const expiresIn = data.rememberMe ? '30d' : env.JWT_EXPIRES_IN;
  const token = signToken(user, expiresIn);

  return sendSuccess(res, { token, user: toPublicUser(user) }, 'Login successful.');
});

// POST /api/auth/forgot-password
const forgotPassword = asyncHandler(async (req, res) => {
  const { errors, data } = validateForgotInput(req.body);
  if (errors.length > 0) {
    throw new AppError('Please enter a valid email address.', 400, errors);
  }

  const user = await User.findOne({ email: data.email, isVerified: true });

  if (user) {
    // The raw token goes in the email. Only its hash is stored in the database.
    const resetToken = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + RESET_TOKEN_MINUTES * 60 * 1000);

    await User.updateOne(
      { _id: user._id },
      { $set: { resetTokenHash: hashValue(resetToken), resetTokenExpiresAt: expiresAt } }
    );

    const resetUrl = `${env.CLIENT_URL}/reset-password?token=${resetToken}`;

    try {
      await sendPasswordResetEmail(user.email, user.fullName, resetUrl);
    } catch (emailError) {
      console.error('Failed to send reset email:', emailError.message);
    }
  }

  return sendSuccess(
    res,
    null,
    'If an account exists for this email, a password reset link has been sent.'
  );
});

// POST /api/auth/reset-password
const resetPassword = asyncHandler(async (req, res) => {
  const { errors, data } = validateResetInput(req.body);
  if (errors.length > 0) {
    throw new AppError('Please fix the highlighted fields.', 400, errors);
  }

  // Find the user whose stored hash matches this token and has not expired.
  const user = await User.findOne({
    resetTokenHash: hashValue(data.token),
    resetTokenExpiresAt: { $gt: new Date() },
  });

  if (!user) {
    throw new AppError('This reset link is invalid or has expired.', 400);
  }

  const passwordHash = await bcrypt.hash(data.password, 10);

  // Removing the reset fields makes the link single-use.
  await User.updateOne(
    { _id: user._id },
    {
      $set: { passwordHash },
      $unset: { resetTokenHash: 1, resetTokenExpiresAt: 1 },
    }
  );

  return sendSuccess(res, null, 'Password reset successful. You can now log in.');
});

module.exports = {
  register,
  verifyOtp,
  resendOtp,
  login,
  forgotPassword,
  resetPassword,
};