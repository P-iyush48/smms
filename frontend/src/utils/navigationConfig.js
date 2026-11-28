// navigationConfig.js
// The single list of modules in the app.
// The sidebar, search box, and routes all read from this file,
// so adding a new module only requires one new entry here.

import {
  LayoutDashboard,
  Users,
  FolderKanban,
  ShoppingCart,
  Factory,
  Warehouse,
  Truck,
  UserCog,
  Calculator,
  BarChart3,
  Sparkles,
  Bell,
  Settings,
} from 'lucide-react';

// Shorter names for the role groups used below
const ALL_ROLES = ['admin', 'manager', 'employee'];
const MANAGEMENT_ROLES = ['admin', 'manager'];
const ADMIN_ONLY = ['admin'];

// "roles" controls which menu items each user sees.
// These checks are for display only. The backend enforces real permissions.
export const navigationItems = [
  {
    label: 'Dashboard',
    path: '/dashboard',
    icon: LayoutDashboard,
    roles: ALL_ROLES,
    description: 'Business overview with key numbers and charts.',
    phase: 'Part 3B',
  },
  {
    label: 'Customers',
    path: '/customers',
    icon: Users,
    roles: MANAGEMENT_ROLES,
    description: 'Customer profiles, contact details, and order history.',
    phase: 'Phase 4',
  },
  {
    label: 'Projects',
    path: '/projects',
    icon: FolderKanban,
    roles: ALL_ROLES,
    description: 'Create and track manufacturing projects.',
    phase: 'Phase 5',
  },
  {
    label: 'Orders',
    path: '/orders',
    icon: ShoppingCart,
    roles: MANAGEMENT_ROLES,
    description: 'Customer orders, pricing, taxes, and order status.',
    phase: 'Phase 6',
  },
  {
    label: 'Production',
    path: '/production',
    icon: Factory,
    roles: ALL_ROLES,
    description: 'Production jobs, stages, and the workflow board.',
    phase: 'Phase 9',
  },
  {
    label: 'Inventory',
    path: '/inventory',
    icon: Warehouse,
    roles: MANAGEMENT_ROLES,
    description: 'Raw materials, stock levels, and low-stock alerts.',
    phase: 'Phase 7',
  },
  {
    label: 'Employees',
    path: '/employees',
    icon: UserCog,
    roles: ADMIN_ONLY,
    description: 'Employee profiles, roles, and task performance.',
    phase: 'Phase 10',
  },
  {
    label: 'Suppliers',
    path: '/suppliers',
    icon: Truck,
    roles: MANAGEMENT_ROLES,
    description: 'Supplier details, purchases, and outstanding payments.',
    phase: 'Phase 8',
  },
  {
    label: 'Cost Estimation',
    path: '/cost-estimation',
    icon: Calculator,
    roles: MANAGEMENT_ROLES,
    description: 'Project cost calculator with estimated pricing.',
    phase: 'Phase 11',
  },
  {
    label: 'Reports',
    path: '/reports',
    icon: BarChart3,
    roles: MANAGEMENT_ROLES,
    description: 'Sales, revenue, expense, and production reports.',
    phase: 'Phase 14',
  },
  {
    label: 'AI Assistant',
    path: '/ai-assistant',
    icon: Sparkles,
    roles: MANAGEMENT_ROLES,
    description: 'Ask questions about your business data.',
    phase: 'Phase 12',
  },
  {
    label: 'Notifications',
    path: '/notifications',
    icon: Bell,
    roles: ALL_ROLES,
    description: 'Alerts for orders, deadlines, stock, and tasks.',
    phase: 'Phase 13',
  },
  {
    label: 'Settings',
    path: '/settings',
    icon: Settings,
    roles: ALL_ROLES,
    description: 'Business, account, and security settings.',
    phase: 'Phase 16',
  },
];

// Returns only the menu items a given role is allowed to see.
export const getVisibleNavItems = (role) => {
  return navigationItems.filter((item) => item.roles.includes(role));
};