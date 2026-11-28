// Button.jsx
// A reusable button with a loading state.
// Disabling the button while loading stops double submissions.

function Button({ children, loading = false, type = 'button', className = '', ...rest }) {
  return (
    <button
      type={type}
      disabled={loading || rest.disabled}
      className={`flex w-full items-center justify-center gap-2 rounded-xl bg-brand-emerald px-4 py-3 text-sm font-semibold text-brand-navy transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60 min-h-11 ${className}`}
      {...rest}
    >
      {loading && (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-brand-navy border-t-transparent" />
      )}
      {children}
    </button>
  );
}

export default Button;