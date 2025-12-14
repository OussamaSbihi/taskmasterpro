import React, { createContext, useContext, useMemo, useState } from 'react';
import { router } from 'expo-router';

import { useTasksStore } from '@/store/useTasksStore';

type UserSession = {
  userId: number;
  role: string;
  email: string;
  name?: string;
};

type AuthContextValue = {
  user: UserSession | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<UserSession>;
  signup: (email: string, password: string, name?: string) => Promise<UserSession>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

let userAutoId = 102;
const userDb: Record<string, UserSession & { password: string }> = {
  'demo@taskmaster.pro': {
    userId: 101,
    role: 'Admin',
    email: 'demo@taskmaster.pro',
    name: 'demo',
    password: 'demo',
  },
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserSession | null>(null);
  const resetTasks = useTasksStore((s) => s.reset);

  const login = async (email: string, password: string) => {
    // Basic simulation: accept any non-empty credentials and attach a role.
    if (!email || !password) {
      throw new Error('Veuillez saisir un email et un mot de passe.');
    }

    const existing = userDb[email];
    if (!existing || existing.password !== password) {
      throw new Error('Identifiants incorrects.');
    }

    const { password: _password, ...session } = existing;
    resetTasks();
    setUser(session);
    return session;
  };

  const signup = async (email: string, password: string, name?: string) => {
    if (!email || !password) {
      throw new Error('Veuillez saisir un email et un mot de passe.');
    }
    if (userDb[email]) {
      throw new Error('Un compte existe déjà avec cet email.');
    }

    const newUser: UserSession & { password: string } = {
      userId: userAutoId++,
      role: 'User',
      email,
      name: name || email.split('@')[0] || 'Utilisateur',
      password,
    };
    userDb[email] = newUser;

    const { password: _pw, ...session } = newUser;
    resetTasks();
    setUser(session);
    return session;
  };

  const logout = () => {
    resetTasks();
    setUser(null);
    router.replace('/(auth)');
  };

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: !!user,
      login,
      signup,
      logout,
    }),
    [user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}

