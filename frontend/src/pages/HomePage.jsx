// HomePage.jsx
// Phase 1 landing page. It shows that the frontend can reach the backend.
// This page will be replaced by the login and dashboard pages in later phases.

import { Factory } from 'lucide-react';
import AnimatedPage from '../components/common/AnimatedPage';
import useServerHealth from '../hooks/useServerHealth';

// Full class names are written out so Tailwind can detect them.
const statusStyles = {
  loading: 'bg-slate-500/20 text-slate-300',
  online: 'bg-emerald-500/20 text-emerald-300',
  offline: 'bg-red-500/20 text-red-300',
};

const statusLabels = {
  loading: 'Checking...',
  online: 'Online',
  offline: 'Offline',
};

function HomePage() {
  const { status, message } = useServerHealth();

  return (
    <AnimatedPage className="flex min-h-screen items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-lg rounded-2xl border border-slate-800 bg-brand-charcoal p-6 shadow-lg sm:p-8">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-brand-emerald/15 p-2">
            <Factory className="h-6 w-6 text-brand-emerald" />
          </div>
          <h1 className="text-xl font-bold text-white sm:text-2xl">
            Smart Manufacturing Management System
          </h1>
        </div>

        <p className="mt-3 text-sm text-slate-400">
          Phase 1 setup is working.
        </p>

        <div className="mt-6 flex items-center justify-between rounded-xl bg-slate-800/60 p-4">
          <span className="text-sm text-slate-300">Backend status</span>
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[status]}`}
          >
            {statusLabels[status]}
          </span>
        </div>

        {message && <p className="mt-3 text-sm text-slate-400">{message}</p>}
      </div>
    </AnimatedPage>
  );
}

export default HomePage;