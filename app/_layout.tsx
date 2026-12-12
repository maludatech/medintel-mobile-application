import {
  Rubik_400Regular,
  Rubik_700Bold,
  useFonts,
} from "@expo-google-fonts/rubik";
import { Stack, useRouter, useSegments } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useColorScheme } from "react-native";
import { useEffect } from "react";
import "react-native-reanimated";
import { SplashView } from "@/components/splash-view";
import { useThemeStore } from "@/stores/useThemeStore";
import { useAuthStore } from "@/stores/useAuthStore";
import "../style/global.css";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    // Use fontsLoaded and fontError to handle both success and error cases
    Rubik: Rubik_400Regular,
    Rubik_700Bold,
  });

  const dark = useColorScheme() === "dark";
  const { user, hydrated, hydrate } = useAuthStore();
  const segments = useSegments();
  const router = useRouter();

  const { ready: themeReady, hydrate: hydrateTheme } = useThemeStore();

  useEffect(() => {
    hydrate();
    hydrateTheme();
  }, [hydrate, hydrateTheme]);

  // Auth gate: signed-out users only see welcome + auth screens
  useEffect(() => {
    if (!hydrated) return;
    const top = segments[0] as string | undefined;
    const inPublic = !top || top === "(auth)";
    if (!user && !inPublic) router.replace("/");
    else if (user && inPublic) router.replace("/dashboard");
  }, [user, hydrated, segments, router]);

  // Hand off from the native splash to the in-app SplashView right away
  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  if ((!fontsLoaded && !fontError) || !hydrated || !themeReady) {
    // Branded splash while fonts/session load (native splash hides once ready)
    return <SplashView />;
  }

  return (
    <>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: dark ? "#0A1809" : "#ffffff" },
          headerTintColor: dark ? "#ffffff" : "#000000",
          contentStyle: { backgroundColor: dark ? "#0d200c" : "#F8F8F8" },
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="edit-profile"
          options={{
            title: "Edit Profile",
            headerBackButtonDisplayMode: "minimal",
            headerShadowVisible: false,
          }}
        />
      </Stack>
      <StatusBar style={dark ? "light" : "dark"} />
    </>
  );
}
