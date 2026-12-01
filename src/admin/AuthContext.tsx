import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { api } from '../lib/api';

interface AdminSession {
  id: number;
  email: string;
  name: string;
}

interface AuthState {
  session: AdminSession | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AdminSession | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get<{ session: AdminSession | null }>('auth/me.php')
      .then((res) => setSession(res.session))
      .catch(() => setSession(null))
      .finally(() => setLoading(false));
  }, []);

  async function signIn(email: string, password: string) {
    try {
      const admin = await api.post<AdminSession>('auth/login.php', { email, password });
      setSession(admin);
      return { error: null };
    } catch (err) {
      return { error: (err as Error).message };
    }
  }

  async function signOut() {
    await api.post('auth/logout.php', {});
    setSession(null);
  }

  return <AuthContext.Provider value={{ session, loading, signIn, signOut }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
