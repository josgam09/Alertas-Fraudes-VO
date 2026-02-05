export type UserRole = "admin" | "supervisor" | "analyst";

export interface AuthUser {
  email: string;
  name: string;
  role: UserRole;
  active: boolean;
}

export interface StoredAuthState {
  currentUser: AuthUser | null;
  users: AuthUser[];
}






