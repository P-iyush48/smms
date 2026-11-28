// emailService.js
// Sends emails using Nodemailer and the SMTP settings in .env.
// In development, Mailtrap catches the emails so nothing reaches real inboxes.

const nodemailer = require('nodemailer');
const env = require('../config/env');

// The transporter is the connection to the mail server.
const transporter = nodemailer.createTransport({
  host: env.SMTP_HOST,
  port: env.SMTP_PORT,
  auth: {
    user: env.SMTP_USER,
    pass: env.SMTP_PASS,
  },
});

const sendOtpEmail = async (toEmail, fullName, otpCode) => {
  await transporter.sendMail({
    from: env.EMAIL_FROM,
    to: toEmail,
    subject: 'Your SMMS verification code',
    text:
      `Hello ${fullName},\n\n` +
      `Your verification code is: ${otpCode}\n\n` +
      `It expires in ${env.OTP_EXPIRES_MINUTES} minutes. ` +
      `If you did not create this account, you can ignore this email.`,
  });
};

module.exports = { sendOtpEmail };