"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

export interface AuthUser {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
}

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (email: string, password: string, name: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// ─── Key for localStorage persistence ────────────────────────────────────────
const STORAGE_KEY = "boma_auth_user";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  // Rehydrate from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setUser(JSON.parse(stored));
      }
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }, []);

  const persist = (u: AuthUser | null) => {
    setUser(u);
    if (u) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  const signInWithGoogle = useCallback(async () => {
    // TODO: replace with Firebase Auth signInWithPopup(provider)
    const mockUser: AuthUser = {
      uid: "google-demo-" + Math.random().toString(36).slice(2, 9),
      email: "demo@gmail.com",
      displayName: "Demo Google User",
      photoURL: "https://ui-avatars.com/api/?name=Demo+User&background=f59e0b&color=fff",
    };
    persist(mockUser);
  }, []);

  const signInWithEmail = useCallback(async (email: string, _password: string) => {
    // TODO: replace with Firebase Auth signInWithEmailAndPassword
    const mockUser: AuthUser = {
      uid: "email-demo-" + Math.random().toString(36).slice(2, 9),
      email,
      displayName: email.split("@")[0],
    };
    persist(mockUser);
  }, []);

  const signUpWithEmail = useCallback(async (email: string, _password: string, name: string) => {
    // TODO: replace with Firebase Auth createUserWithEmailAndPassword
    const mockUser: AuthUser = {
      uid: "new-demo-" + Math.random().toString(36).slice(2, 9),
      email,
      displayName: name,
    };
    persist(mockUser);
  }, []);

  const signOut = useCallback(async () => {
    // TODO: replace with Firebase Auth signOut()
    persist(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, signInWithGoogle, signInWithEmail, signUpWithEmail, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
