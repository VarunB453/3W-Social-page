import { useState, useEffect } from 'react';
import { authAPI, setToken } from '../services/api';
import { AuthContext } from './auth-context';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    authAPI.me()
      .then((data) => {
        if (!cancelled) {
          if (data.token) setToken(data.token);
          setUser(data.user);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setToken(null);
          setUser(null);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  async function signup(formData) {
    const data = await authAPI.signup(formData);
    if (data.token) setToken(data.token);
    setUser(data.user);
    return data;
  }

  async function login(formData) {
    const data = await authAPI.login(formData);
    if (data.token) setToken(data.token);
    setUser(data.user);
    return data;
  }

  async function logout() {
    try {
      await authAPI.logout();
    } finally {
      setToken(null);
      setUser(null);
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
