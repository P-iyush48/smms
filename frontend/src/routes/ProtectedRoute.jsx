// ProtectedRoute.jsx
// Wraps private pages. If nobody is logged in, send the visitor to /login.
// This only controls what the browser shows. The backend protect middleware
// is what actually keeps the data safe.

import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function ProtectedRoute({ children }) {
  const { isLoggedIn } = useAuth();
  const location = useLocation();

  if (!isLoggedIn) {
    // Remember where the user was trying to go, so login can send them back.
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
}

export default ProtectedRoute;