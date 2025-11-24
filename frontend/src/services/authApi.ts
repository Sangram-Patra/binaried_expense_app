import { httpClient } from "./httpClient";
import type {
  AuthResponse,
  LoginPayload,
  RegisterPayload,
} from "../types/auth";

// Thin API wrapper for when the real backend is implemented.
// Currently not used because login is handled with a fixed demo user (admin/admin).
export const authApi = {
  async login(payload: LoginPayload): Promise<AuthResponse> {
    const { data } = await httpClient.post<AuthResponse>(
      "/auth/login",
      payload
    );
    return data;
  },

  async register(payload: RegisterPayload): Promise<AuthResponse> {
    const { data } = await httpClient.post<AuthResponse>(
      "/auth/register",
      payload
    );
    return data;
  },

  async me(): Promise<AuthResponse["user"]> {
    const { data } = await httpClient.get<AuthResponse["user"]>("/auth/me");
    return data;
  },
};
