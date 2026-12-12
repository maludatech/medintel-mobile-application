import { Tabs } from "expo-router";
import { useColorScheme } from "react-native";
import { useAuthStore } from "@/stores/useAuthStore";
import { Activity, History, LayoutDashboard, User } from "lucide-react-native";

export default function TabsLayout() {
  const dark = useColorScheme() === "dark";
  const user = useAuthStore((s) => s.user);
  // Signed out: unmount tabs before children read a null user
  if (!user) return null;
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#22c55e",
        tabBarInactiveTintColor: dark ? "#9ca3af" : "#6b7280",
        tabBarStyle: {
          backgroundColor: dark ? "#0A1809" : "#ffffff",
          borderTopColor: dark ? "#14351a" : "#e5e7eb",
        },
      }}
    >
      <Tabs.Screen name="dashboard" options={{ title: "Dashboard", tabBarIcon: ({ color, size }) => <LayoutDashboard color={color} size={size} /> }} />
      <Tabs.Screen name="symptom-check" options={{ title: "Check", tabBarIcon: ({ color, size }) => <Activity color={color} size={size} /> }} />
      <Tabs.Screen name="history" options={{ title: "History", tabBarIcon: ({ color, size }) => <History color={color} size={size} /> }} />
      <Tabs.Screen name="profile" options={{ title: "Profile", tabBarIcon: ({ color, size }) => <User color={color} size={size} /> }} />
    </Tabs>
  );
}
