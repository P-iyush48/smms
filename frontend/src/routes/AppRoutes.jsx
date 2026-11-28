// AppRoutes.jsx
// Maps every frontend URL to a page.
// Logged-in pages share the DashboardLayout (sidebar and navbar).

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import RoleRoute from './RoleRoute';
import DashboardLayout from '../components/layout/DashboardLayout';
import PlaceholderPage from '../components/common/PlaceholderPage';
import { navigationItems } from '../utils/navigationConfig';
import RegisterPage from '../pages/auth/RegisterPage';
import VerifyOtpPage from '../pages/auth/VerifyOtpPage';
import LoginPage from '../pages/auth/LoginPage';
import ForgotPasswordPage from '../pages/auth/ForgotPasswordPage';
import ResetPasswordPage from '../pages/auth/ResetPasswordPage';
import DashboardPlaceholderPage from '../pages/dashboard/DashboardPlaceholderPage';

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public pages */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/verify-otp" element={<VerifyOtpPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />

        {/* Private pages: must be logged in, and share the dashboard layout */}
        <Route
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<DashboardPlaceholderPage />} />

          {/* One route per module, generated from the navigation list */}
          {navigationItems
            .filter((item) => item.path !== '/dashboard')
            .map((item) => (
              <Route
                key={item.path}
                path={item.path}
                element={
                  <RoleRoute allowedRoles={item.roles}>
                    <PlaceholderPage
                      title={item.label}
                      description={item.description}
                      phase={item.phase}
                    />
                  </RoleRoute>
                }
              />
            ))}
        </Route>

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;