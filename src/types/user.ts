// types/user.ts
export type UserRole = "member" | "admin" | "team" | "partner";

export interface ShvUserProfile {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  createdAt: string; // ISO
  updatedAt?: string; // ISO
}
