// TextInput.jsx
// A reusable labeled input that shows an error message under it.

function TextInput({ label, name, error, ...rest }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-sm font-medium text-slate-300">
        {label}
      </label>
      <input
        id={name}
        name={name}
        aria-invalid={Boolean(error)}
        className={`min-h-11 rounded-xl border bg-brand-navy px-3 py-2.5 text-sm text-white outline-none transition focus:ring-2 ${
          error
            ? 'border-red-500 focus:ring-red-500/40'
            : 'border-slate-700 focus:border-brand-emerald focus:ring-brand-emerald/40'
        }`}
        {...rest}
      />
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}

export default TextInput;