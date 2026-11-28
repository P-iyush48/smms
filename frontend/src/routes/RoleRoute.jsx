// RoleRoute.jsx
// Shows a page only to users whose role is in allowedRoles.
// Other users see a "restricted" message instead.
// This is a frontend convenience. The backend must enforce the same rules.

import { ShieldAlert } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

function RoleRoute({ allowedRoles, children }) {
  const { user } = useAuth();

  if (!allowedRoles.includes(user?.role)) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm dark:border-slate-800 dark:bg-brand-charcoal sm:p-10">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/15">
          <ShieldAlert className="h-6 w-6 text-red-500" />
        </div>
        <h1 className="mt-4 text-xl font-bold">Access restricted</h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Your role does not have permission to view this page.
        </p>
      </section>
    );
  }

  return children;
}

export default RoleRoute;