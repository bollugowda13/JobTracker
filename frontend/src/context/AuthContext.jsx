import React, { createContext, useState, useEffect } from 'react';
import API from '../api';

export const AuthContext = createContext();

export function AuthProvider({ children }) {

  const [token, setToken] = useState(
    localStorage.getItem('token')
  );

  const [user, setUser] = useState(() => {
  try {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  } catch {
    localStorage.removeItem('user');
    return null;
  }
});

  // Add or remove the token from API requests
  useEffect(() => {
    if (token) {
      API.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      delete API.defaults.headers.common['Authorization'];
    }
  }, [token]);

  // Save login or registration information
  const saveAuth = (data) => {
    setToken(data.token);
    setUser(data.user);

    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
  };

  // Login function
  const login = async (email, password) => {
    const response = await API.post('/auth/login', {
      email,
      password
    });

    saveAuth(response.data);
    return response.data;
  };

  // Registration function
  const register = async (name, email, password) => {
    const response = await API.post('/auth/register', {
      name,
      email,
      password
    });

    saveAuth(response.data);
    return response.data;
  };

  // Logout function
  const logout = () => {
    setToken(null);
    setUser(null);

    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        register,
        logout,
        isAuthenticated: !!token
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
