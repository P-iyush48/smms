// PlaceholderPage.jsx
// Temporary content for modules that are built in later phases.
// It states clearly what is coming, so nothing looks broken.

import { Construction } from 'lucide-react';

function PlaceholderPage({ title, description, phase }) {
  return (
    <section className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center shadow-sm dark:border-slate-700 dark:bg-brand-charcoal sm:p-10">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand-emerald/15">
        <Construction className="h-6 w-6 text-brand-emerald" />
      </div>
      <h1 className="mt-4 text-xl font-bold sm:text-2xl">{title}</h1>
      <p className="mx-auto mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
        {description}
      </p>
      <span className="mt-4 inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
        Coming in {phase}
      </span>
    </section>
  );
}

export default PlaceholderPage;