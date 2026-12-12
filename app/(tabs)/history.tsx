import { HistorySkeleton } from "@/components/ui/skeleton";
import { Card, RiskBadge, Screen } from "@/components/ui/screen";
import { api, HistoryItem } from "@/lib/api";
import { useAuthStore } from "@/stores/useAuthStore";
import { shareHistoryReport } from "@/lib/report";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { ActivityIndicator, Alert, Pressable, Text, View } from "react-native";
import { Download } from "lucide-react-native";

export default function HistoryScreen() {
  const userId = useAuthStore((s) => s.user?.userId);
  const name = useAuthStore((s) => s.user?.name);
  const [busyId, setBusyId] = useState<string | null>(null);

  const exportEntry = async (h: HistoryItem) => {
    setBusyId(h.id);
    try {
      await shareHistoryReport({ patient: name ?? "Anonymous", entry: h });
    } catch (e: any) {
      Alert.alert("Could not create report", e.message);
    } finally {
      setBusyId(null);
    }
  };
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
      {!items && !error ? <HistorySkeleton /> : null}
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
          <Pressable
            onPress={() => exportEntry(h)}
            disabled={busyId === h.id}
            className="flex-row items-center gap-2 self-start pt-1"
          >
            {busyId === h.id ? (
              <ActivityIndicator size="small" color="#22c55e" />
            ) : (
              <Download size={16} color="#22c55e" />
            )}
            <Text className="font-bold text-green-600">Download report</Text>
          </Pressable>
        </Card>
      ))}
    </Screen>
  );
}
