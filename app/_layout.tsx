import {
  Rubik_400Regular,
  Rubik_700Bold,
  useFonts,
} from "@expo-google-fonts/rubik";
import { Stack, useRouter, useSegments } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { AppState, useColorScheme } from "react-native";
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
  const { user, hydrated, hydrate, checkExpiry } = useAuthStore();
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
    // Reachable whether signed in or out (legal pages, reset-link deep link)
    if (top === "privacy-policy" || top === "terms-of-service" || top === "reset-password") return;
    const inPublic = !top || top === "(auth)";
    if (!user && !inPublic) router.replace("/");
    else if (user && inPublic) router.replace("/dashboard");
  }, [user, hydrated, segments, router]);

  // Hand off from the native splash to the in-app SplashView right away
  // Sign out when the 3-day session lapses while the app is in the background
  useEffect(() => {
    const sub = AppState.addEventListener("change", (state) => {
      if (state === "active") checkExpiry();
    });
    return () => sub.remove();
  }, [checkExpiry]);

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
        <Stack.Screen name="privacy-policy" options={{ title: "Privacy Policy", headerBackButtonDisplayMode: "minimal", headerShadowVisible: false }} />
        <Stack.Screen name="terms-of-service" options={{ title: "Terms of Service", headerBackButtonDisplayMode: "minimal", headerShadowVisible: false }} />
        <Stack.Screen name="reset-password" options={{ headerShown: false }} />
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
