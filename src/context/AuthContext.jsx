
import { createContext, useContext, useState } from 'react';
import API from '../services/api';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const register = async (name, email, password) => {
    const response = await API.post('/auth/register', {
      name,
      email,
      password,
    });

    const userData = response.data;

    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('token', userData.token);

    setUser(userData);

    return userData;
  };

  const login = async (email, password) => {
    const response = await API.post('/auth/login', {
      email,
      password,
    });

    const userData = response.data;

    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('token', userData.token);

    setUser(userData);

    return userData;
  };

  const logout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, register, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
