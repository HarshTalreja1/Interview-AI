import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import * as authClient from '../api/authClient.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    authClient
      .fetchCurrentUser()
      .then(setUser)
      .finally(() => setInitializing(false));
  }, []);

  const register = useCallback(async (form) => {
    const { user: newUser } = await authClient.register(form);
    setUser(newUser);
    return newUser;
  }, []);

  const login = useCallback(async (form) => {
    const { user: loggedInUser } = await authClient.login(form);
    setUser(loggedInUser);
    return loggedInUser;
  }, []);

  const logout = useCallback(async () => {
    await authClient.logout();
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, initializing, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
