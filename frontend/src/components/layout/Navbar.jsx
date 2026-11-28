// Navbar.jsx
// The top bar: menu button (mobile), search, theme toggle, notifications, and avatar.

import { Bell, Menu, Moon, Sun } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import SearchBox from '../common/SearchBox';

// "Lucknow Admin" becomes "LA"
const getInitials = (name = '') => {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
};

function Navbar({ onMenuClick }) {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-slate-200 bg-white/90 px-4 backdrop-blur dark:border-slate-800 dark:bg-brand-charcoal/90 sm:px-6">
      {/* Menu button only appears on screens smaller than 1024px */}
      <button
        type="button"
        onClick={onMenuClick}
        aria-label="Open menu"
        className="shrink-0 rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* min-w-0 lets the search box shrink on very small screens */}
      <div className="min-w-0 flex-1 max-w-md">
        <SearchBox role={user?.role} />
      </div>

      <div className="flex shrink-0 items-center gap-1 sm:gap-2">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          className="rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>

        <Link
          to="/notifications"
          aria-label="Notifications"
          className="rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <Bell className="h-5 w-5" />
        </Link>

        <div className="ml-1 flex items-center gap-2 border-l border-slate-200 pl-2 dark:border-slate-700 sm:pl-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-emerald/20 text-sm font-semibold text-brand-emerald">
            {getInitials(user?.fullName)}
          </div>
          <span className="hidden max-w-[120px] truncate text-sm font-medium md:block">
            {user?.fullName}
          </span>
        </div>
      </div>
    </header>
  );
}

export default Navbar;