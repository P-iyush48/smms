// PasswordInput.jsx
// A password field with a show/hide toggle.

import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

function PasswordInput({ label, name, error, ...rest }) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-sm font-medium text-slate-300">
        {label}
      </label>
      <div className="relative">
        <input
          id={name}
          name={name}
          type={isVisible ? 'text' : 'password'}
          aria-invalid={Boolean(error)}
          className={`min-h-11 w-full rounded-xl border bg-brand-navy px-3 py-2.5 pr-11 text-sm text-white outline-none transition focus:ring-2 ${
            error
              ? 'border-red-500 focus:ring-red-500/40'
              : 'border-slate-700 focus:border-brand-emerald focus:ring-brand-emerald/40'
          }`}
          {...rest}
        />
        <button
          type="button"
          onClick={() => setIsVisible((previous) => !previous)}
          aria-label={isVisible ? 'Hide password' : 'Show password'}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-400 hover:text-white"
        >
          {isVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}

export default PasswordInput;