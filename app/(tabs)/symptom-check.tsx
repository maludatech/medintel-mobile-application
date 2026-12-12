import { AnalyzingSkeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { OptionPicker } from "@/components/ui/option-picker";
import { Card, RiskBadge, Screen } from "@/components/ui/screen";
import { api, Condition } from "@/lib/api";
import { SYMPTOM_LIST, durationOptions, severityOptions } from "@/lib/constants";
import { useAuthStore } from "@/stores/useAuthStore";
import { shareSymptomReport } from "@/lib/report";
import { useState } from "react";
import { Alert, Pressable, Text, View } from "react-native";

export default function SymptomCheck() {
  const userId = useAuthStore((s) => s.user?.userId);
  const name = useAuthStore((s) => s.user?.name);
  const [exporting, setExporting] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const [duration, setDuration] = useState("");
  const [severity, setSeverity] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [results, setResults] = useState<Condition[] | null>(null);

  const toggle = (s: string) =>
    setSelected((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));

  const analyze = async () => {
    if (!userId) return;
    setLoading(true);
    setError("");
    try {
      const { conditions } = await api.analyze({
        userId: userId ?? "",
        symptoms: selected,
        duration,
        severity,
      });
      setResults(conditions);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const exportReport = async () => {
    if (!results) return;
    setExporting(true);
    try {
      await shareSymptomReport({
        patient: name ?? "Anonymous",
        duration,
        severity,
        symptoms: selected,
        results,
      });
    } catch (e: any) {
      Alert.alert("Could not create report", e.message);
    } finally {
      setExporting(false);
    }
  };

  const reset = () => {
    setResults(null);
    setSelected([]);
    setDuration("");
    setSeverity("");
  };

  if (loading) {
    return (
      <Screen>
        <Text className="text-black dark:text-white">Analyzing your symptoms with MedIntel AI…</Text>
        <AnalyzingSkeleton />
      </Screen>
    );
  }

  if (results) {
    return (
      <Screen>
        <Text className="text-2xl font-bold text-black dark:text-white">Your results</Text>
        {results.map((c, i) => (
          <Card key={i}>
            <Text className="text-xl font-bold text-black dark:text-white">{c.name}</Text>
            <Text className="text-green-500 font-bold">{c.likelihood}% likelihood</Text>
            <RiskBadge risk={c.risk} />
            <Text className="text-black dark:text-white">{c.recommendation}</Text>
          </Card>
        ))}
        <Text className="text-xs text-gray-500">
          This is AI-generated and not a medical diagnosis. Always consult a qualified healthcare professional.
        </Text>
        <Button title="Download report (PDF)" onPress={exportReport} loading={exporting} />
        <Button title="New check" variant="outline" onPress={reset} />
      </Screen>
    );
  }

  return (
    <Screen>
      <Text className="text-2xl font-bold text-black dark:text-white">Symptom checker</Text>
      <Text className="text-black dark:text-white">Select your symptoms for an AI-powered analysis.</Text>
      <View className="flex-row flex-wrap gap-2">
        {SYMPTOM_LIST.map((s) => {
          const on = selected.includes(s);
          return (
            <Pressable
              key={s}
              onPress={() => toggle(s)}
              className={`px-3 py-2 rounded-full border ${on ? "bg-green-500 border-green-500" : "border-gray-300 dark:border-green-900"}`}
            >
              <Text className={on ? "text-white font-bold" : "text-black dark:text-white"}>
                {s.replaceAll("_", " ")}
              </Text>
            </Pressable>
          );
        })}
      </View>
      <OptionPicker label="Duration" options={durationOptions} value={duration} onChange={setDuration} />
      <OptionPicker label="Severity" options={severityOptions} value={severity} onChange={setSeverity} />
      {error ? <Text className="text-red-500">{error}</Text> : null}
      <Button
        title="Analyze symptoms"
        onPress={analyze}
        loading={loading}
        disabled={selected.length === 0 || !duration || !severity}
      />
    </Screen>
  );
}
