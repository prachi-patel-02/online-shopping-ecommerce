import { createContext, useContext, useState, useEffect } from 'react';
import { getCurrentUser, clearCurrentUser } from '../utils/localStorageHelpers';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user from localStorage on mount
  useEffect(() => {
    const user = getCurrentUser();
    if (user) {
      setCurrentUser(user);
    }
    setLoading(false);
  }, []);

  const login = (user) => {
    setCurrentUser(user);
  };

  const logout = () => {
    clearCurrentUser();
    setCurrentUser(null);
  };

  const updateSessionUser = (updatedInfo) => {
    setCurrentUser(prev => ({ ...prev, ...updatedInfo }));
  };

  const value = {
    currentUser,
    isAuthenticated: !!currentUser,
    login,
    logout,
    updateSessionUser,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
