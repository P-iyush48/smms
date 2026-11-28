// Breadcrumbs.jsx
// Builds the navigation trail from the current URL.
// Example: /customers/42 shows  Dashboard > Customers > 42

import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { navigationItems } from '../../utils/navigationConfig';

// Uses the menu label if one matches the URL, otherwise tidies the text.
// Example: "cost-estimation" becomes "Cost Estimation".
const formatSegment = (segment) => {
  const matchingItem = navigationItems.find((item) => item.path === `/${segment}`);
  if (matchingItem) return matchingItem.label;

  return segment
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
};

function Breadcrumbs() {
  const { pathname } = useLocation();
  const segments = pathname.split('/').filter(Boolean);

  // Each crumb knows its label and the full path up to that point.
  const crumbs = segments.map((segment, index) => ({
    label: formatSegment(segment),
    path: '/' + segments.slice(0, index + 1).join('/'),
  }));

  return (
    <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1 text-sm text-slate-500 dark:text-slate-400">
      <Link to="/dashboard" className="hover:text-brand-emerald" aria-label="Dashboard home">
        <Home className="h-4 w-4" />
      </Link>

      {crumbs.map((crumb, index) => {
        const isLast = index === crumbs.length - 1;

        return (
          <span key={crumb.path} className="flex items-center gap-1">
            <ChevronRight className="h-4 w-4" />
            {isLast ? (
              <span aria-current="page" className="font-medium text-slate-900 dark:text-white">
                {crumb.label}
              </span>
            ) : (
              <Link to={crumb.path} className="hover:text-brand-emerald">
                {crumb.label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}

export default Breadcrumbs;