import { useThemeStore } from "@/stores/useThemeStore";
import { Moon, Sun } from "lucide-react-native";
import { Pressable, useColorScheme } from "react-native";

/** Sun/moon button: flips between light and dark (like the web app). */
export function ThemeToggle() {
  const dark = useColorScheme() === "dark";
  const setPreference = useThemeStore((s) => s.setPreference);

  return (
    <Pressable
      onPress={() => setPreference(dark ? "light" : "dark")}
      hitSlop={10}
      accessibilityRole="button"
      accessibilityLabel="Toggle theme"
      className="h-10 w-10 items-center justify-center rounded-full bg-white dark:bg-[#0A1809] border border-gray-100 dark:border-green-950"
    >
      {dark ? <Moon size={20} color="#fff" /> : <Sun size={20} color="#22c55e" />}
    </Pressable>
  );
}
