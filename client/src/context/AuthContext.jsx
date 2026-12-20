import { createContext, useContext, useState } from 'react';
import * as authApi from '../api/auth';

const STORAGE_KEY = 'nyx-user';
const AuthContext = createContext(null);

const loadUser = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadUser);

  const saveUser = (u) => {
    setUser(u);
    if (u) localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    else localStorage.removeItem(STORAGE_KEY);
  };

  const value = {
    user,
    login: async (email, password) => saveUser(await authApi.login(email, password)),
    signup: async (data) => saveUser(await authApi.signup(data)),
    logout: () => saveUser(null),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
