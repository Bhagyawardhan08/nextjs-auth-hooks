"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (userData: User) => void;
  logout: () => void;
}

const AUTH_STORAGE_KEY = "auth_session_user";

export const AuthContext = createContext<AuthContextValue | undefined>(
  undefined
);

function isValidUser(value: unknown): value is User {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === "string" &&
    typeof candidate.name === "string" &&
    typeof candidate.email === "string"
  );
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  // Starts true while we check localStorage on the client after mount.
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Hydrate session from localStorage once on mount so refreshes preserve login state.
  useEffect(() => {
    let isMounted = true;

    Promise.resolve().then(() => {
      if (!isMounted) return;

      try {
        const storedUser = window.localStorage.getItem(AUTH_STORAGE_KEY);
        if (storedUser) {
          const parsed: unknown = JSON.parse(storedUser);
          if (isValidUser(parsed)) {
            setUser(parsed);
          } else {
            window.localStorage.removeItem(AUTH_STORAGE_KEY);
          }
        }
      } catch {
        // Clear corrupted storage if JSON.parse fails or storage is malformed.
        window.localStorage.removeItem(AUTH_STORAGE_KEY);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  // Update in-memory session state and persist to localStorage.
  const login = useCallback((userData: User) => {
    setUser(userData);
    window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(userData));
  }, []);

  // Clear both in-memory session state and persisted localStorage entry.
  const logout = useCallback(() => {
    setUser(null);
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: user !== null,
      isLoading,
      login,
      logout,
    }),
    [user, isLoading, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
