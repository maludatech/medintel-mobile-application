import { OptionPicker } from "@/components/ui/option-picker";
import { Card, RiskBadge, Screen } from "@/components/ui/screen";
import { HistorySkeleton } from "@/components/ui/skeleton";
import { TextField } from "@/components/ui/text-field";
import { api, HistoryItem } from "@/lib/api";
import { shareHistoryReport } from "@/lib/report";
import { useAuthStore } from "@/stores/useAuthStore";
import { useFocusEffect } from "expo-router";
import { Download } from "lucide-react-native";
import { useCallback, useMemo, useState } from "react";
import { ActivityIndicator, Alert, Pressable, Text, View } from "react-native";

const riskFilters = [
  { value: "all", label: "All" },
  { value: "Low", label: "Low" },
  { value: "Medium", label: "Medium" },
  { value: "High", label: "High" },
];

export default function HistoryScreen() {
  const userId = useAuthStore((s) => s.user?.userId);
  const name = useAuthStore((s) => s.user?.name);
  const [items, setItems] = useState<HistoryItem[] | null>(null);
  const [error, setError] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [risk, setRisk] = useState("all");

  const load = useCallback(async () => {
    if (!userId) return;
    try {
      const r = await api.history(userId);
      setItems(r.history);
      setError("");
    } catch (e: any) {
      setError(e.message);
    }
  }, [userId]);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );

  const refresh = async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  };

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

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (items ?? []).filter(
      (h) =>
        (risk === "all" || h.riskLevel === risk) &&
        (!q ||
          h.AIPrediction.toLowerCase().includes(q) ||
          h.symptoms.replaceAll("_", " ").toLowerCase().includes(q)),
    );
  }, [items, query, risk]);

  return (
    <Screen onRefresh={refresh} refreshing={refreshing}>
      <Text className="text-2xl font-bold text-black dark:text-white">History</Text>
      {items && items.length > 0 ? (
        <>
          <TextField
            label="Search"
            value={query}
            onChangeText={setQuery}
            placeholder="Search by condition or symptom"
            clearButtonMode="while-editing"
          />
          <OptionPicker label="Risk level" options={riskFilters} value={risk} onChange={setRisk} />
        </>
      ) : null}
      {!items && !error ? <HistorySkeleton /> : null}
      {error ? <Text className="text-red-500">{error}</Text> : null}
      {items?.length === 0 ? <Text className="text-gray-500">No checks yet.</Text> : null}
      {items && items.length > 0 && filtered.length === 0 ? (
        <Text className="text-gray-500">No results match your filters.</Text>
      ) : null}
      {filtered.map((h) => (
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
