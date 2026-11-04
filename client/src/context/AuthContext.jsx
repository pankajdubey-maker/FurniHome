import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { api, getToken, setToken } from '../api.js';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [ready, setReady] = useState(false);
  const [canRegister, setCanRegister] = useState(false);

  const checkSetup = useCallback(async () => {
    try { setCanRegister((await api.get('/auth/setup-status')).canRegister); } catch { setCanRegister(false); }
  }, []);

  useEffect(() => {
    (async () => {
      if (getToken()) {
        try { setAdmin((await api.get('/auth/me')).admin); }
        catch (e) { if (e.status === 401) setToken(null); }
      }
      await checkSetup();
      setReady(true);
    })();
  }, [checkSetup]);

  const login = async (email, password) => {
    const r = await api.post('/auth/login', { email, password });
    setToken(r.token); setAdmin(r.admin);
  };
  const register = async (name, email, password) => {
    const r = await api.post('/auth/register', { name, email, password });
    setToken(r.token); setAdmin(r.admin); setCanRegister(false);
  };
  const logout = useCallback(() => { setToken(null); setAdmin(null); checkSetup(); }, [checkSetup]);

  return (
    <AuthContext.Provider value={{ admin, ready, canRegister, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
