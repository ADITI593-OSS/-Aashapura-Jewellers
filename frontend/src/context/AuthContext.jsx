import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/client';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('aashapura_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(false);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const res = await api.post('/auth/login/', { email, password });
      const { user: userData, tokens } = res.data;
      localStorage.setItem('aashapura_access_token', tokens.access);
      localStorage.setItem('aashapura_refresh_token', tokens.refresh);
      localStorage.setItem('aashapura_user', JSON.stringify(userData));
      setUser(userData);
      return { success: true, user: userData };
    } catch (err) {
      return {
        success: false,
        error: err.response?.data?.error || 'Invalid email or password',
      };
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    setLoading(true);
    try {
      const res = await api.post('/auth/register/', userData);
      const { user: newUser, tokens } = res.data;
      localStorage.setItem('aashapura_access_token', tokens.access);
      localStorage.setItem('aashapura_refresh_token', tokens.refresh);
      localStorage.setItem('aashapura_user', JSON.stringify(newUser));
      setUser(newUser);
      return { success: true, user: newUser };
    } catch (err) {
      const errMsgs = err.response?.data;
      let error = 'Registration failed';
      if (typeof errMsgs === 'object') {
        error = Object.values(errMsgs).flat().join(', ');
      }
      return { success: false, error };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('aashapura_access_token');
    localStorage.removeItem('aashapura_refresh_token');
    localStorage.removeItem('aashapura_user');
    setUser(null);
  };

  const isAdmin = user?.role === 'ADMIN';

  return (
    <AuthContext.Provider
      value={{
        user,
        isAdmin,
        loading,
        login,
        register,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
