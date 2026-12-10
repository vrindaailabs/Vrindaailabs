
import type { UserRole } from "@/types/user";

/**
 * Login Request
 */
export interface LoginRequest {
  email: string;
  password: string;
}

/**
 * Public registration request.
 * Role is assigned by the backend.
 */
export interface RegisterRequest {
  fullName: string;
  email: string;
  password: string;
}

/**
 * Forgot Password Request
 */
export interface ForgotPasswordRequest {
  email: string;
}

/**
 * Reset Password Request
 */
export interface ResetPasswordRequest {
  token: string;
  newPassword: string;
  confirmPassword: string;
}

/**
 * Authentication Response
 */
export interface AuthenticationResponse {
  token: string;
  refreshToken: string;
  message: string;
}

/**
 * Generic API Response
 */
export interface ApiResponse<T> {
  success: boolean;
  status: number;
  message: string;
  data: T;
}

/**
 * Role-based dashboard route.
 */
export function getDashboardPath(role: UserRole): string {
  switch (role) {
    case "ADMIN":
      return "/admin";
    case "HR":
      return "/hr";
    case "USER":
      return "/employee";
    default:
      return "/login";
  }
}
