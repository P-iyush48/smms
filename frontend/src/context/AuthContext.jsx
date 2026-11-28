// AuthContext.jsx
// Holds the logged-in user for the whole app.
// Any component can call useAuth() to read the user or log in/out.

import { createContext, useContext, useState } from 'react';
import { getSavedUser, saveSession, clearSession } from '../utils/tokenStorage';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // Start with whatever user was saved from a previous visit, if any.
  const [user, setUser] = useState(() => getSavedUser());

  // Called after a successful login.
  const login = (token, userData, rememberMe) => {
    saveSession(token, userData, rememberMe);
    setUser(userData);
  };

  // Removes the token and user from storage.
  const logout = () => {
    clearSession();
    setUser(null);
  };

  const value = {
    user,
    isLoggedIn: Boolean(user),
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Custom hook: lets any component write const { user } = useAuth();
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return context;
}
