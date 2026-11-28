// DashboardPlaceholderPage.jsx
// A temporary logged-in page. The real dashboard is built in Phase 3.

import { useAuth } from '../../context/AuthContext';
import Button from '../../components/common/Button';

function DashboardPlaceholderPage() {
  const { user, logout } = useAuth();

  return (
    <div className="flex min-h-screen items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-brand-charcoal p-6 text-center shadow-lg sm:p-8">
        <h1 className="text-2xl font-bold text-white">Welcome, {user?.fullName}</h1>
        <p className="mt-2 text-sm text-slate-400">
          You are logged in as <span className="text-brand-emerald">{user?.role}</span>.
        </p>
        <p className="mt-1 text-sm text-slate-500">The dashboard arrives in Phase 3.</p>
        <div className="mt-6">
          <Button onClick={logout}>Log out</Button>
        </div>
      </div>
    </div>
  );
}

export default DashboardPlaceholderPage;