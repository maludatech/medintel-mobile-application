import { Card, RiskBadge, Screen } from "@/components/ui/screen";
import { api, HistoryItem } from "@/lib/api";
import { useAuthStore } from "@/stores/useAuthStore";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { ActivityIndicator, Text, View } from "react-native";

export default function HistoryScreen() {
  const userId = useAuthStore((s) => s.user?.userId);
  const [items, setItems] = useState<HistoryItem[] | null>(null);
  const [error, setError] = useState("");

  useFocusEffect(
    useCallback(() => {
      if (!userId) return;
      let active = true;
      api
        .history(userId)
        .then((r) => active && setItems(r.history))
        .catch((e) => active && setError(e.message));
      return () => {
        active = false;
      };
    }, [userId]),
  );

  return (
    <Screen>
      <Text className="text-2xl font-bold text-black dark:text-white">History</Text>
      {!items && !error ? <ActivityIndicator color="#22c55e" /> : null}
      {error ? <Text className="text-red-500">{error}</Text> : null}
      {items?.length === 0 ? <Text className="text-gray-500">No checks yet.</Text> : null}
      {items?.map((h) => (
        <Card key={h.id}>
          <View className="flex-row justify-between items-center">
            <Text className="text-lg font-bold text-black dark:text-white">{h.AIPrediction}</Text>
            <RiskBadge risk={h.riskLevel} />
          </View>
          <Text className="text-xs text-gray-500">{h.date} · {h.time}</Text>
          <Text className="text-black dark:text-white capitalize">
            {h.symptoms.replaceAll("_", " ")}
          </Text>
          <Text className="text-xs text-gray-500">
            {h.severity} · {h.duration} · {h.confidentialScore}% confidence
          </Text>
        </Card>
      ))}
    </Screen>
  );
}
