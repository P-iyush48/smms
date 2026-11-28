// SearchBox.jsx
// Searches the modules the current user can access.
// Press Enter to open the first match, or click a result.

import { useState } from 'react';
import { Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getVisibleNavItems } from '../../utils/navigationConfig';

function SearchBox({ role }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const searchTerm = query.trim().toLowerCase();
  const results = searchTerm
    ? getVisibleNavItems(role).filter((item) =>
        item.label.toLowerCase().includes(searchTerm)
      )
    : [];

  const goToPage = (path) => {
    setQuery('');
    navigate(path);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && results.length > 0) {
      goToPage(results[0].path);
    }
    if (event.key === 'Escape') {
      setQuery('');
    }
  };

  return (
    <div className="relative w-full">
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Search modules..."
        aria-label="Search modules"
        className="min-h-11 w-full rounded-xl border border-slate-300 bg-slate-50 py-2 pl-9 pr-3 text-sm outline-none transition focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/30 dark:border-slate-700 dark:bg-brand-navy"
      />

      {results.length > 0 && (
        <ul className="absolute left-0 right-0 z-30 mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg dark:border-slate-700 dark:bg-brand-charcoal">
          {results.map((item) => (
            <li key={item.path}>
              <button
                type="button"
                onClick={() => goToPage(item.path)}
                className="w-full px-3 py-2.5 text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SearchBox;