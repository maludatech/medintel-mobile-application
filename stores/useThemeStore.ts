import * as SecureStore from "expo-secure-store";
import { Appearance } from "react-native";
import { create } from "zustand";

export type ThemePreference = "system" | "light" | "dark";

const KEY = "medintel_theme";

const apply = (pref: ThemePreference) =>
  // "unspecified" = follow the device setting
  Appearance.setColorScheme(pref === "system" ? "unspecified" : pref);

interface ThemeState {
  preference: ThemePreference;
  ready: boolean;
  hydrate: () => Promise<void>;
  setPreference: (pref: ThemePreference) => Promise<void>;
}

export const useThemeStore = create<ThemeState>((set) => ({
  preference: "system",
  ready: false,

  hydrate: async () => {
    try {
      const saved = await SecureStore.getItemAsync(KEY);
      if (saved === "light" || saved === "dark" || saved === "system") {
        apply(saved);
        set({ preference: saved });
      }
    } catch {
      // storage unavailable: stay on system theme
    } finally {
      set({ ready: true });
    }
  },

  setPreference: async (pref) => {
    apply(pref);
    set({ preference: pref });
    await SecureStore.setItemAsync(KEY, pref).catch(() => {});
  },
}));
