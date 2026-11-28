// VerifyOtpPage.jsx
// Lets the user enter the six-digit code from their email.
// Includes a resend button with a 30-second cooldown.

import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import TextInput from '../../components/forms/TextInput';
import Button from '../../components/common/Button';
import { verifyOtp, resendOtp } from '../../services/authService';
import { getErrorMessage, getFieldErrors } from '../../utils/errorMessage';

const RESEND_COOLDOWN_SECONDS = 30;

function VerifyOtpPage() {
  const navigate = useNavigate();
  const location = useLocation();

  // The register page passes the email through navigation state.
  const [email, setEmail] = useState(location.state?.email || '');
  const [otp, setOtp] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  // Counts the cooldown down by one second each tick.
  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((seconds) => seconds - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  const handleVerify = async (event) => {
    event.preventDefault();
    setFieldErrors({});
    setFormError('');
    setSuccessMessage('');
    setIsSubmitting(true);

    try {
      const result = await verifyOtp(email, otp);
      setSuccessMessage(result.message);
      // Short pause so the user sees the success message, then go to login.
      setTimeout(() => navigate('/login'), 1500);
    } catch (error) {
      setFieldErrors(getFieldErrors(error));
      setFormError(getErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResend = async () => {
    setFormError('');
    setSuccessMessage('');
    setIsResending(true);

    try {
      const result = await resendOtp(email);
      setSuccessMessage(result.message);
      setCooldown(RESEND_COOLDOWN_SECONDS);
    } catch (error) {
      setFormError(getErrorMessage(error));
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-brand-charcoal p-6 shadow-lg sm:p-8">
        <h1 className="text-2xl font-bold text-white">Verify your email</h1>
        <p className="mt-1 text-sm text-slate-400">
          Enter the six-digit code we sent to your email address.
        </p>

        {formError && (
          <div className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
            {formError}
          </div>
        )}
        {successMessage && (
          <div className="mt-5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-300">
            {successMessage}
          </div>
        )}

        <form onSubmit={handleVerify} noValidate className="mt-6 flex flex-col gap-4">
          <TextInput
            label="Email"
            name="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            error={fieldErrors.email}
            autoComplete="email"
          />
          <TextInput
            label="Verification code"
            name="otp"
            inputMode="numeric"
            maxLength={6}
            placeholder="123456"
            value={otp}
            onChange={(event) => setOtp(event.target.value.replace(/\D/g, ''))}
            error={fieldErrors.otp}
            autoComplete="one-time-code"
          />

          <Button type="submit" loading={isSubmitting}>
            {isSubmitting ? 'Verifying...' : 'Verify email'}
          </Button>
        </form>

        <div className="mt-5 flex items-center justify-between text-sm">
          <button
            type="button"
            onClick={handleResend}
            disabled={cooldown > 0 || isResending || !email}
            className="font-medium text-brand-emerald hover:underline disabled:cursor-not-allowed disabled:text-slate-500 disabled:no-underline"
          >
            {isResending
              ? 'Sending...'
              : cooldown > 0
                ? `Resend code in ${cooldown}s`
                : 'Resend code'}
          </button>
          <Link to="/login" className="text-slate-400 hover:text-white">
            Back to login
          </Link>
        </div>
      </div>
    </div>
  );
}

export default VerifyOtpPage;