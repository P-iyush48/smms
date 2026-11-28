// env.js
// Reads every environment variable in one place.
// The rest of the app imports from here instead of using process.env directly.

const env = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: Number(process.env.PORT) || 5000,
  CLIENT_URL: process.env.CLIENT_URL || 'http://localhost:5173',

  MONGODB_URI: process.env.MONGODB_URI || '',

  JWT_SECRET: process.env.JWT_SECRET || '',
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '1d',

  // Email settings (Mailtrap in development)
  SMTP_HOST: process.env.SMTP_HOST || '',
  SMTP_PORT: Number(process.env.SMTP_PORT) || 2525,
  SMTP_USER: process.env.SMTP_USER || '',
  SMTP_PASS: process.env.SMTP_PASS || '',
  EMAIL_FROM: process.env.EMAIL_FROM || 'SMMS <no-reply@smms.local>',

  // How long a verification code stays valid
  OTP_EXPIRES_MINUTES: Number(process.env.OTP_EXPIRES_MINUTES) || 10,
};

// In production, stop the app early if a critical secret is missing.
if (env.NODE_ENV === 'production') {
  if (!env.JWT_SECRET) throw new Error('JWT_SECRET must be set in production.');
  if (!env.MONGODB_URI) throw new Error('MONGODB_URI must be set in production.');
}

module.exports = env;