import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';

/**
 * Higher-Order Component to safeguard private paths.
 * Deflects unauthenticated users to the identity terminal.
 */
export const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-slate-50">
        <div className="w-10 h-10 spinner-ring"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    // Preserve requested location history for destination routing redirects upon login success
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};