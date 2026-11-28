// security.js
// Helpers for creating and hashing one-time codes.

const crypto = require('crypto');

// Creates a random 6-digit code, such as "049213".
const generateSixDigitOtp = () => {
  return String(crypto.randomInt(100000, 1000000));
};

// Turns a value into a one-way fingerprint (SHA-256).
// We store fingerprints of codes, so the real code is never saved.
const hashValue = (value) => {
  return crypto.createHash('sha256').update(String(value)).digest('hex');
};

module.exports = { generateSixDigitOtp, hashValue };