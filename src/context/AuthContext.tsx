import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { AuthUser, StoredAuthState, UserRole } from "@/types/auth";

type LoginResult = { success: true } | { success: false; message: string };

interface AuthContextValue {
  user: AuthUser | null;
  users: AuthUser[];
  login: (email: string, password: string) => LoginResult;
  logout: () => void;
  createUser: (user: Omit<AuthUser, "active"> & { active?: boolean }) => void;
  toggleUser: (email: string) => void;
}

const demoUsers: AuthUser[] = [
  { email: "admin@jetsmart.com", name: "Administrador", role: "admin", active: true },
  { email: "supervisor@jetsmart.com", name: "Supervisor", role: "supervisor", active: true },
  { email: "analista@jetsmart.com", name: "Analista", role: "analyst", active: true },
];

const DEMO_PASSWORD = "password123";
const STORAGE_KEY = "alertvoucher_auth_state";

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const loadState = (): StoredAuthState => {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return { currentUser: null, users: demoUsers };
  try {
    const parsed = JSON.parse(raw) as StoredAuthState;
    return {
      currentUser: parsed.currentUser ?? null,
      users: parsed.users?.length ? parsed.users : demoUsers,
    };
  } catch {
    return { currentUser: null, users: demoUsers };
  }
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [users, setUsers] = useState<AuthUser[]>(demoUsers);

  useEffect(() => {
    const state = loadState();
    setUser(state.currentUser);
    setUsers(state.users);
  }, []);

  useEffect(() => {
    const payload: StoredAuthState = { currentUser: user, users };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  }, [user, users]);

  const login = (email: string, password: string): LoginResult => {
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!found) return { success: false, message: "Usuario no encontrado" };
    if (!found.active) return { success: false, message: "Usuario inactivo" };
    if (password !== DEMO_PASSWORD) return { success: false, message: "Credenciales inválidas" };
    setUser(found);
    return { success: true };
  };

  const logout = () => setUser(null);

  const createUser = (newUser: Omit<AuthUser, "active"> & { active?: boolean }) => {
    setUsers(prev => [...prev, { ...newUser, active: newUser.active ?? true }]);
  };

  const toggleUser = (email: string) => {
    setUsers(prev =>
      prev.map(u => (u.email === email ? { ...u, active: !u.active } : u)),
    );
  };

  const value = useMemo<AuthContextValue>(
    () => ({ user, users, login, logout, createUser, toggleUser }),
    [user, users],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};

export const roleRedirect = (role: UserRole) => {
  if (role === "admin") return "/admin";
  if (role === "supervisor") return "/supervisor";
  return "/analyst";
};






