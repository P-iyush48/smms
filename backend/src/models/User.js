// User.js
// The User model describes one user account in MongoDB.
// Fields marked "select: false" are hidden from normal queries,
// so passwords and codes never leak into API responses by accident.

const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true, maxlength: 100 },

    // unique: true creates a database index, so duplicate emails are rejected
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },

    phone: { type: String, required: true, trim: true },

    passwordHash: { type: String, required: true, select: false },

    // Public registration always creates an employee.
    // Admins and managers are assigned by an existing admin.
    role: {
      type: String,
      enum: ['admin', 'manager', 'employee'],
      default: 'employee',
    },

    isVerified: { type: Boolean, default: false },
    termsAcceptedAt: { type: Date, required: true },

    // Email verification code (stored as a hash, never as plain text)
    otpHash: { type: String, select: false },
    otpExpiresAt: { type: Date, select: false },
    otpAttempts: { type: Number, default: 0, select: false },

    // Password reset (used in Phase 2B)
    resetTokenHash: { type: String, select: false },
    resetTokenExpiresAt: { type: Date, select: false },
  },
  {
    timestamps: true, // Adds createdAt and updatedAt automatically
  }
);

module.exports = mongoose.model('User', userSchema);