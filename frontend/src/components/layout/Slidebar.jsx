// Sidebar.jsx
// The main navigation.
// Desktop: always visible on the left.
// Mobile and tablet: a drawer that slides in from the left.

import { useRef } from 'react';
import { NavLink } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Factory, LogOut, X } from 'lucide-react';
import { getVisibleNavItems } from '../../utils/navigationConfig';
import { useAuth } from '../../context/AuthContext';

function Sidebar({ isOpen, onClose }) {
  const { user, logout } = useAuth();
  const navRef = useRef(null);
  const visibleItems = getVisibleNavItems(user?.role);

  // Staggered entrance for menu items when the mobile drawer opens.
  // Runs again each time isOpen changes.
  useGSAP(
    () => {
      if (!isOpen) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.fromTo(
        navRef.current.querySelectorAll('[data-nav-item]'),
        { opacity: 0, x: -12 },
        {
          opacity: 1,
          x: 0,
          duration: 0.3,
          stagger: 0.04,
          ease: 'power2.out',
          clearProps: 'all',
        }
      );
    },
    { dependencies: [isOpen], scope: navRef }
  );

  return (
    <>
      {/* Dark background behind the drawer on small screens. Tapping it closes the menu. */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-black/60 transition-opacity duration-300 lg:hidden ${
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-300 dark:border-slate-800 dark:bg-brand-charcoal lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo and close button (close button only shows on small screens) */}
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-5 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-brand-emerald/15 p-1.5">
              <Factory className="h-5 w-5 text-brand-emerald" />
            </div>
            <span className="font-bold">SMMS</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Menu items. Only items allowed for this user's role appear. */}
        <nav ref={navRef} aria-label="Main navigation" className="flex-1 overflow-y-auto p-3">
          <ul className="flex flex-col gap-1">
            {visibleItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    data-nav-item
                    className={({ isActive }) =>
                      `flex min-h-11 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                        isActive
                          ? 'bg-brand-emerald/15 text-brand-emerald'
                          : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`
                    }
                  >
                    <Icon className="h-5 w-5 shrink-0" />
                    {item.label}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* User info and logout. Placed here so logout works on phones too. */}
        <div className="border-t border-slate-200 p-3 dark:border-slate-800">
          <div className="mb-2 px-2">
            <p className="truncate text-sm font-medium">{user?.fullName}</p>
            <p className="text-xs capitalize text-slate-500 dark:text-slate-400">{user?.role}</p>
          </div>
          <button
            type="button"
            onClick={logout}
            className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-red-500 hover:bg-red-500/10"
          >
            <LogOut className="h-5 w-5" />
            Log out
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;