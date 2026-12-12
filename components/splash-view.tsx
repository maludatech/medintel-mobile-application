import { APP_NAME } from "@/lib/constants";
import { StatusBar } from "expo-status-bar";
import { BrainCircuit } from "lucide-react-native";
import { useEffect } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

/** Branded in-app splash; matches the native splash (#55CC4B + white mark). */
export function SplashView() {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(1, {
      duration: 700,
      easing: Easing.out(Easing.cubic),
    });
  }, [progress]);

  const style = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ scale: 0.9 + 0.1 * progress.value }],
  }));

  return (
    <View
      style={{ flex: 1, backgroundColor: "#55CC4B" }}
      className="items-center justify-center"
    >
      <StatusBar style="light" />
      <Animated.View style={style} className="items-center gap-4">
        <View className="h-24 w-24 items-center justify-center rounded-3xl bg-white/20">
          <BrainCircuit size={56} color="#fff" strokeWidth={2} />
        </View>
        <Text className="text-4xl font-bold text-white">{APP_NAME}</Text>
        <Text className="text-base text-white/90">Your AI Health Companion</Text>
      </Animated.View>
      <View className="absolute bottom-16">
        <ActivityIndicator color="#fff" />
      </View>
    </View>
  );
}
