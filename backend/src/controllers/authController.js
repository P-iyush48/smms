// authController.js
// Business logic for registration and email verification.

const bcrypt = require('bcryptjs');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/apiResponse');
const { generateSixDigitOtp, hashValue } = require('../utils/security');
const { sendOtpEmail } = require('../servies/emailService');
const { validateRegisterInput, validateOtpInput } = require('../validators/authValidator');
const env = require('../config/env');

const OTP_MAX_ATTEMPTS = 5;

// Creates a new code, saves its fingerprint, and emails the code.
// We use updateOne instead of save() so that fields not loaded
// from the database (such as passwordHash) are not touched.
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

  // SECURITY: we never read "role" from req.body.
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
    // The account is saved, so the user can request a new code later.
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

  // The OTP fields are hidden by default, so we ask for them explicitly.
  const user = await User.findOne({ email: data.email }).select(
    '+otpHash +otpExpiresAt +otpAttempts'
  );

  // Same message for "no account" and "wrong code" so attackers learn nothing.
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

  // Code is correct: mark the account verified and remove the code.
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

  // Only send a code to unverified accounts.
  // The response is the same either way, so the endpoint cannot reveal which emails exist.
  if (user && !user.isVerified) {
    await issueOtp(user._id, user.email, user.fullName);
  }

  return sendSuccess(
    res,
    null,
    'If an unverified account exists for this email, a new code has been sent.'
  );
});

module.exports = { register, verifyOtp, resendOtp };