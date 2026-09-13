import { useColorScheme } from "@/hooks/use-color-scheme";
import { APP_NAME } from "@/lib/constants";
import { StatusBar } from "expo-status-bar";
import { BrainCircuit } from "lucide-react-native";
import { Text, View } from "react-native";

export default function App() {
  const colorScheme = useColorScheme();

  return (
    <>
      <StatusBar style={colorScheme === "dark" ? "light" : "dark"} />
      <View className="flex-1 flex flex-col gap-8 items-center justify-center bg-white dark:bg-black">
        <View className="flex flex-row gap-2 items-center">
          <BrainCircuit
            size={32}
            color={colorScheme === "dark" ? "#fff" : "#22c55e"}
            strokeWidth={2.2}
          />
          <Text className="text-3xl font-bold text-green-500">{APP_NAME}</Text>
        </View>

        <Text className="dark:text-white text-black font-bold">
          Your AI Health Companion
        </Text>

        <Text className="text-sm text-center text-green-400 dark:text-[#C5E9C2] px-4">
          Get instant health insights, risk predictions, and personalized tips
          to help you stay healthy
        </Text>
      </View>
    </>
  );
}
