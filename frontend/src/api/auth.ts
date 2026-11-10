import { apiRequest } from "./client";

export interface AuthUser {
  id: number;
  username: string;
  email: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
}

export interface LoginData {
  username: string;
  password: string;
}

export async function registerUser(data: RegisterData): Promise<AuthUser> {

  return apiRequest<AuthUser>("/api/auth/register/", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function loginUser(data: LoginData): Promise<AuthUser> {

  return apiRequest<AuthUser>("/api/auth/login/", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function logoutUser(): Promise<void> {

  await apiRequest<void>("/api/auth/logout/", {
    method: "POST",
  });
}

export async function getCurrentUser(): Promise<AuthUser> {
  return apiRequest<AuthUser>("/api/auth/me/");
}
