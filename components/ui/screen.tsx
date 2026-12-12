import { ReactNode } from "react";
import { KeyboardAvoidingView, Platform, RefreshControl, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function Screen({
  children,
  padTop = true,
  onRefresh,
  refreshing = false,
}: {
  children: ReactNode;
  padTop?: boolean;
  onRefresh?: () => void;
  refreshing?: boolean;
}) {
  const insets = useSafeAreaInsets();
  return (
    <KeyboardAvoidingView
      className="flex-1 bg-[#F8F8F8] dark:bg-[rgb(13,32,12)]"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        refreshControl={
          onRefresh ? (
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#22c55e" colors={["#22c55e"]} />
          ) : undefined
        }
        contentContainerStyle={{
          padding: 20,
          paddingTop: padTop ? insets.top + 16 : 20,
          paddingBottom: 40,
          gap: 16,
        }}
      >
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

export function Card({ children }: { children: ReactNode }) {
  return (
    <View className="rounded-2xl bg-white dark:bg-[#0A1809] p-4 gap-2 border border-gray-100 dark:border-green-950">
      {children}
    </View>
  );
}

export function RiskBadge({ risk }: { risk: string }) {
  const color =
    risk === "High"
      ? "bg-red-100 text-red-600"
      : risk === "Low"
        ? "bg-green-100 text-green-700"
        : "bg-yellow-100 text-yellow-700";
  const [bg, fg] = color.split(" ");
  return (
    <View className={`self-start rounded-full px-3 py-1 ${bg}`}>
      <Text className={`text-xs font-bold ${fg}`}>{risk}</Text>
    </View>
  );
}
