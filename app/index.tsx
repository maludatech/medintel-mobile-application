import { Button } from "@/components/ui/button";
import { APP_NAME } from "@/lib/constants";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { BrainCircuit } from "lucide-react-native";
import { Text, View } from "react-native";

export default function Welcome() {
  const router = useRouter();

  return (
    <View
      style={{ flex: 1, backgroundColor: "#55CC4B" }}
      className="items-center justify-between px-8 pb-14 pt-32"
    >
      <StatusBar style="light" />
      <View className="items-center gap-4">
        <View className="h-24 w-24 items-center justify-center rounded-3xl bg-white/20">
          <BrainCircuit size={56} color="#fff" strokeWidth={2} />
        </View>
        <Text className="text-4xl font-bold text-white">{APP_NAME}</Text>
        <Text className="text-lg font-bold text-white">
          Your AI Health Companion
        </Text>
        <Text className="text-center text-base text-white/90">
          Get instant health insights, risk predictions, and personalized tips
          to help you stay healthy
        </Text>
      </View>

      <View className="w-full gap-3">
        <Button title="Get Started" variant="light" onPress={() => router.push("/sign-up")} />
        <Button title="I already have an account" variant="ghost" onPress={() => router.push("/sign-in")} />
      </View>
    </View>
  );
}
