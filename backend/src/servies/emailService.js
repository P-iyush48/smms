// emailService.js
// The only file that knows how to send email.
// Other code calls these functions without worrying about SMTP details.

const nodemailer = require('nodemailer');
const env = require('../config/env');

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

const sendPasswordResetEmail = async (toEmail, fullName, resetUrl) => {
  await transporter.sendMail({
    from: env.EMAIL_FROM,
    to: toEmail,
    subject: 'Reset your SMMS password',
    text:
      `Hello ${fullName},\n\n` +
      `Click this link to choose a new password:\n${resetUrl}\n\n` +
      `The link expires in 15 minutes. ` +
      `If you did not request a reset, you can ignore this email.`,
  });
};

module.exports = { sendOtpEmail, sendPasswordResetEmail };