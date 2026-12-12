import { jwtDecode } from "jwt-decode";
import * as SecureStore from "expo-secure-store";
import { create } from "zustand";

export interface User {
  userId: string;
  name: string;
  email: string;
  username: string;
  dateOfBirth: string;
  gender: "male" | "female" | "other";
  bloodGroup: string;
  genotype: string;
  smoking: "yes" | "no";
  alcohol: "yes" | "no";
  exerciseLevel: "none" | "light" | "moderate" | "heavy";
  dietType: string;
  registrationDate: string;
}

const KEY = "medintel_session";

interface AuthState {
  user: User | null;
  exp?: number;
  token?: string;
  hydrated: boolean;
  sessionExpired: boolean;
  checkExpiry: () => Promise<void>;
  hydrate: () => Promise<void>;
  signIn: (token: string, registrationDate: string) => Promise<void>;
  updateUser: (patch: Partial<User>) => Promise<void>;
  signOut: () => Promise<void>;
}

type JwtPayload = Omit<User, "registrationDate"> & { exp?: number };

const persist = (user: User, exp?: number, token?: string) =>
  SecureStore.setItemAsync(KEY, JSON.stringify({ user, exp, token }));

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  hydrated: false,
  sessionExpired: false,

  checkExpiry: async () => {
    const { user, exp } = get();
    if (user && exp && exp * 1000 <= Date.now()) {
      await SecureStore.deleteItemAsync(KEY);
      set({ user: null, exp: undefined, token: undefined, sessionExpired: true });
    }
  },

  hydrate: async () => {
    try {
      const raw = await SecureStore.getItemAsync(KEY);
      if (raw) {
        const { user, exp, token } = JSON.parse(raw);
        // sessions saved before tokens were stored have none: require sign-in
        if (token && (!exp || exp * 1000 > Date.now())) {
          set({ user, exp, token });
        } else {
          await SecureStore.deleteItemAsync(KEY);
          if (token) set({ sessionExpired: true });
        }
      }
    } catch {
      // corrupt/unavailable storage: start signed out
    } finally {
      set({ hydrated: true });
    }
  },

  signIn: async (token, registrationDate) => {
    const { exp, ...claims } = jwtDecode<JwtPayload>(token);
    const user: User = { ...claims, registrationDate };
    await persist(user, exp, token);
    set({ user, exp, token, sessionExpired: false });
  },

  updateUser: async (patch) => {
    const current = get().user;
    if (!current) return;
    const user = { ...current, ...patch };
    await persist(user, get().exp, get().token);
    set({ user });
  },

  signOut: async () => {
    await SecureStore.deleteItemAsync(KEY);
    set({ user: null, exp: undefined, token: undefined });
  },
}));
