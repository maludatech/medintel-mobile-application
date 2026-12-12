import { ThemeToggle } from "@/components/theme-toggle";
import { Card, RiskBadge, Screen } from "@/components/ui/screen";
import { DashboardSkeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { api, DashboardData } from "@/lib/api";
import { healthTips } from "@/lib/constants";
import { useAuthStore } from "@/stores/useAuthStore";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { Text, View } from "react-native";

export default function Dashboard() {
  const user = useAuthStore((s) => s.user);
  const userId = user?.userId;
  const router = useRouter();
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  // Pick one tip per day (stable across renders, no impure call)
  const tip = healthTips[new Date().getDate() % healthTips.length];

  const load = useCallback(async () => {
    if (!userId) return;
    try {
      setData(await api.dashboard(userId));
      setError("");
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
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

  return (
    <Screen onRefresh={refresh} refreshing={refreshing}>
      <View className="flex-row items-center justify-between">
        <Text className="text-2xl font-bold text-black dark:text-white">
          Hello, {user?.name.split(" ")[0]} 👋
        </Text>
        <ThemeToggle />
      </View>
      {loading ? <DashboardSkeleton /> : null}
      {error ? <Text className="text-red-500">{error}</Text> : null}

      {data ? (
        <>
          <View className="flex-row gap-3">
            <View className="flex-1"><Card>
              <Text className="text-xs text-gray-500">Avg. confidence</Text>
              <Text className="text-2xl font-bold text-green-500">{data.accuracy}</Text>
            </Card></View>
            <View className="flex-1"><Card>
              <Text className="text-xs text-gray-500">Checks this month</Text>
              <Text className="text-2xl font-bold text-green-500">{data.monthlySymptoms}</Text>
            </Card></View>
          </View>

          <Card>
            <Text className="font-bold text-black dark:text-white">Last prediction</Text>
            {data.lastPrediction ? (
              <>
                <Text className="text-lg text-black dark:text-white">{data.lastPrediction.condition}</Text>
                <Text className="text-gray-500">{data.lastPrediction.createdAt}</Text>
                <RiskBadge risk={data.lastPrediction.risk} />
              </>
            ) : (
              <Text className="text-gray-500">No predictions yet.</Text>
            )}
          </Card>

          <Card>
            <Text className="font-bold text-black dark:text-white">Recent predictions</Text>
            {data.recentPredictions.length === 0 ? (
              <Text className="text-gray-500">Nothing to show yet.</Text>
            ) : (
              data.recentPredictions.slice(0, 5).map((p, i) => (
                <View key={i} className="flex-row justify-between items-center py-1">
                  <View>
                    <Text className="text-black dark:text-white">{p.condition}</Text>
                    <Text className="text-xs text-gray-500">{p.date}</Text>
                  </View>
                  <RiskBadge risk={p.risk} />
                </View>
              ))
            )}
          </Card>
        </>
      ) : null}

      <Card>
        <Text className="font-bold text-black dark:text-white">💡 Health tip</Text>
        <Text className="text-black dark:text-white">{tip}</Text>
      </Card>
      <Button title="Check my symptoms" onPress={() => router.push("/symptom-check")} />
    </Screen>
  );
}
