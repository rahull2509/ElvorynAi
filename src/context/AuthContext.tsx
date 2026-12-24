import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api } from '../lib/api';
import type { PublicUser } from '../types/app';

interface AuthContextValue {
  user: PublicUser | null;
  authenticated: boolean;
  projectCount: number;
  loading: boolean;
  pendingPrompt: string | null;
  setPendingPrompt: (prompt: string | null) => void;
  refreshSession: () => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (name: string, email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  incrementProjectCount: () => void;
  setProjectCount: React.Dispatch<React.SetStateAction<number>>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<PublicUser | null>(null);
  const [authenticated, setAuthenticated] = useState(false);
  const [projectCount, setProjectCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [pendingPrompt, setPendingPrompt] = useState<string | null>(null);

  const refreshSession = useCallback(async () => {
    try {
      const res = await api.getSession();
      setAuthenticated(res.authenticated);
      setUser(res.user);
      setProjectCount(res.projectCount);
    } catch {
      setAuthenticated(false);
      setUser(null);
      setProjectCount(0);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshSession();
  }, [refreshSession]);

  const signIn = useCallback(async (email: string, password: string) => {
    const res = await api.signIn({ email, password });
    setAuthenticated(res.authenticated);
    setUser(res.user);
    setProjectCount(res.projectCount);
  }, []);

  const signUp = useCallback(async (name: string, email: string, password: string) => {
    const res = await api.signUp({ name, email, password });
    setAuthenticated(res.authenticated);
    setUser(res.user);
    setProjectCount(res.projectCount);
  }, []);

  const signOut = useCallback(async () => {
    await api.signOut();
    setAuthenticated(false);
    setUser(null);
    setProjectCount(0);
    setPendingPrompt(null);
  }, []);

  const incrementProjectCount = useCallback(() => {
    setProjectCount((c) => c + 1);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        authenticated,
        projectCount,
        loading,
        pendingPrompt,
        setPendingPrompt,
        refreshSession,
        signIn,
        signUp,
        signOut,
        incrementProjectCount,
        setProjectCount,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
