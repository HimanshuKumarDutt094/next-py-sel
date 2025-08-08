'use client';
import { createContext, ReactNode, useEffect, useState } from 'react';

export const AuthContext = createContext<boolean>(false);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [authenticated, setAuthenticated] = useState<boolean>(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('http://localhost:8000/status/', { credentials: 'include' });
        if (res.ok) {
          const data: { authenticated: boolean } = await res.json();
          setAuthenticated(data.authenticated);
        }
      } catch (error) {
        console.error('Failed to check auth:', error);
      }
    })();
  }, []);

  return (
    <AuthContext value={authenticated}>
      {children}
    </AuthContext>
  );
};
