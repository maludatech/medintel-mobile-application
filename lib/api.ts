import { useAuthStore } from "@/stores/useAuthStore";
import { BACKEND_URL } from "./constants";

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function request<T>(
  path: string,
  options: { method?: string; body?: unknown; query?: Record<string, string> } = {},
): Promise<T> {
  const qs = options.query ? "?" + new URLSearchParams(options.query) : "";
  let res: Response;
  try {
    res = await fetch(`${BACKEND_URL}${path}${qs}`, {
      method: options.method ?? "GET",
      headers: {
        "Content-Type": "application/json",
        ...(useAuthStore.getState().token
          ? { Authorization: `Bearer ${useAuthStore.getState().token}` }
          : {}),
      },
      body: options.body ? JSON.stringify(options.body) : undefined,
    });
  } catch {
    throw new ApiError("Network error. Check your connection.", 0);
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    // Server rejected our token (expired/invalid): end the session
    if (res.status === 401 && data.code === "UNAUTHENTICATED") {
      useAuthStore.setState({ sessionExpired: true });
      void useAuthStore.getState().signOut();
    }
    throw new ApiError(
      data.message || data.error || "Something went wrong",
      res.status,
    );
  }
  return data as T;
}

export interface DashboardData {
  user: { name: string; email: string };
  lastPrediction: {
    condition: string;
    confidence: number;
    risk: "Low" | "Moderate" | "High";
    createdAt: string;
  } | null;
  accuracy: string;
  monthlySymptoms: number;
  recentPredictions: {
    condition: string;
    confidence: string;
    risk: "Low" | "Moderate" | "High";
    date: string;
  }[];
}

export interface HistoryItem {
  id: string;
  date: string;
  time: string;
  symptoms: string;
  AIPrediction: string;
  riskLevel: "Low" | "Medium" | "High";
  severity: string;
  duration: string;
  confidentialScore: number;
}

export interface Condition {
  name: string;
  likelihood: number;
  risk: "Low" | "Medium" | "High";
  duration: string;
  severity: string;
  recommendation: string;
}

export const api = {
  signIn: (email: string, password: string) =>
    request<{ token: string; registrationDate: string }>("/api/auth/sign-in", {
      method: "POST",
      body: { email: email.trim().toLowerCase(), password },
    }),
  signUp: (body: Record<string, string>) =>
    request<{ message: string }>("/api/auth/sign-up", { method: "POST", body }),
  forgotPassword: (email: string) =>
    request<{ message: string }>("/api/auth/forgot-password", {
      method: "POST",
      body: { email: email.trim(), source: "mobile" },
    }),
  resetPassword: (email: string, token: string, password: string) =>
    request<{ message: string }>("/api/auth/reset-password", {
      method: "POST",
      body: { email, token, password },
    }),
  dashboard: (userId: string) =>
    request<DashboardData>("/api/user/dashboard", { query: { userId } }),
  history: (userId: string) =>
    request<{ history: HistoryItem[] }>("/api/user/history", { query: { userId } }),
  analyze: (body: {
    userId: string;
    symptoms: string[];
    duration: string;
    severity: string;
  }) => request<{ conditions: Condition[] }>("/api/user/analyze", { method: "POST", body }),
  updateProfile: (body: Record<string, string>) =>
    request<{ message: string }>("/api/user/profile", { method: "PATCH", body }),
  deleteAccount: (userId: string, password: string) =>
    request<{ message: string }>("/api/user/profile", {
      method: "DELETE",
      body: { userId, password },
    }),
};
