import React, { createContext, useContext, useState } from 'react';

export interface CurrentUser {
  id: string;
  name: string;
  role: string;
  permissions: string[];
}

interface AuthContextType {
  user: CurrentUser | null;
  login: (user: CurrentUser) => void;
  logout: () => void;
  hasPermission: (permission: string) => boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<CurrentUser | null>(null);

  const login = (u: CurrentUser) => setUser(u);
  const logout = () => setUser(null);

  const hasPermission = (permission: string) => {
    if (!user) return false;
    if (user.role === 'admin') return true; // admin override
    return user.permissions?.includes(permission);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, hasPermission }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};