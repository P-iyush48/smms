// ResetPasswordPage.jsx
// Reads the token from the URL (?token=...) and sets a new password.

import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import PasswordInput from '../../components/forms/PasswordInput';
import Button from '../../components/common/Button';
import { resetPassword } from '../../services/authService';
import { getErrorMessage, getFieldErrors } from '../../utils/errorMessage';

function ResetPasswordPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') || '';

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFieldErrors({});
    setFormError('');
    setSuccessMessage('');
    setIsSubmitting(true);

    try {
      const result = await resetPassword(token, password, confirmPassword);
      setSuccessMessage(result.message);
      setTimeout(() => navigate('/login'), 1500);
    } catch (error) {
      setFieldErrors(getFieldErrors(error));
      setFormError(getErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  // No token in the URL means the link is incomplete.
  if (!token) {
    return (
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-brand-charcoal p-6 text-center sm:p-8">
          <h1 className="text-xl font-bold text-white">Invalid reset link</h1>
          <p className="mt-2 text-sm text-slate-400">
            This link is incomplete. Request a new one.
          </p>
          <Link to="/forgot-password" className="mt-5 inline-block text-brand-emerald hover:underline">
            Request a new link
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-brand-charcoal p-6 shadow-lg sm:p-8">
        <h1 className="text-2xl font-bold text-white">Choose a new password</h1>
        <p className="mt-1 text-sm text-slate-400">
          At least 8 characters, with a letter and a number.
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

        <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-4">
          <PasswordInput
            label="New password"
            name="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            error={fieldErrors.password}
            autoComplete="new-password"
          />
          <PasswordInput
            label="Confirm new password"
            name="confirmPassword"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            error={fieldErrors.confirmPassword}
            autoComplete="new-password"
          />
          <Button type="submit" loading={isSubmitting}>
            {isSubmitting ? 'Saving...' : 'Reset password'}
          </Button>
        </form>
      </div>
    </div>
  );
}

export default ResetPasswordPage;