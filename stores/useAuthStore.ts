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
  hydrated: boolean;
  hydrate: () => Promise<void>;
  signIn: (token: string, registrationDate: string) => Promise<void>;
  updateUser: (patch: Partial<User>) => Promise<void>;
  signOut: () => Promise<void>;
}

type JwtPayload = Omit<User, "registrationDate"> & { exp?: number };

const persist = (user: User, exp?: number) =>
  SecureStore.setItemAsync(KEY, JSON.stringify({ user, exp }));

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  hydrated: false,

  hydrate: async () => {
    try {
      const raw = await SecureStore.getItemAsync(KEY);
      if (raw) {
        const { user, exp } = JSON.parse(raw);
        if (!exp || exp * 1000 > Date.now()) {
          set({ user });
        } else {
          await SecureStore.deleteItemAsync(KEY);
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
    await persist(user, exp);
    set({ user });
  },

  updateUser: async (patch) => {
    const current = get().user;
    if (!current) return;
    const user = { ...current, ...patch };
    const raw = await SecureStore.getItemAsync(KEY);
    const exp = raw ? JSON.parse(raw).exp : undefined;
    await persist(user, exp);
    set({ user });
  },

  signOut: async () => {
    await SecureStore.deleteItemAsync(KEY);
    set({ user: null });
  },
}));
