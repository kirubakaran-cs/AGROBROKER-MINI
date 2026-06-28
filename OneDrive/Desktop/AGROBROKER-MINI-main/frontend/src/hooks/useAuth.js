import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext.jsx';

/**
 * Custom hook to consume the AuthContext safely within components.
 * Throws a clear structural error if used outside an AuthProvider scope.
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  
  if (!context) {
    throw new Error('useAuth must be executed within an explicit <AuthProvider> runtime context.');
  }
  
  return context;
};