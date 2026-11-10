import {
  getCurrentUser,
  loginUser,
  logoutUser,
  registerUser,
  type AuthUser,
  type LoginData,
  type RegisterData,
} from "@/api/auth";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createContext, useContext, type ReactNode } from "react";

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  error: string | null;
  login: (data: LoginData) => Promise<AuthUser>;
  register: (data: RegisterData) => Promise<AuthUser>;
  logout: () => Promise<void>;
  loggingIn: boolean;
  registering: boolean;
  loggingOut: boolean;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();

  const currentUserQuery = useQuery({
    queryKey: ["currentUser"],
    queryFn: getCurrentUser,
    retry: false,
  });

  const loginMutation = useMutation({
    mutationFn: loginUser,
    onSuccess: (user) => {
      queryClient.setQueryData(["currentUser"], user);
    },
  });

  const registerMutation = useMutation({
    mutationFn: registerUser,
  });

  const logoutMutation = useMutation({
    mutationFn: logoutUser,
    onSuccess: () => {
      queryClient.setQueryData(["currentUser"], null);
    },
  });

  const login = (data: LoginData) => loginMutation.mutateAsync(data);

  const register = (data: RegisterData) => registerMutation.mutateAsync(data);

  const logout = () => logoutMutation.mutateAsync();

  const error =
    loginMutation.error?.message ??
    registerMutation.error?.message ??
    logoutMutation.error?.message ??
    null;

  return (
    <AuthContext.Provider
      value={{
        user: currentUserQuery.data ?? null,
        loading: currentUserQuery.isPending,
        error,
        login,
        register,
        logout,
        loggingIn: loginMutation.isPending,
        registering: registerMutation.isPending,
        loggingOut: logoutMutation.isPending,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used within AuthProvider");
    }

    return context;
}