import { Screen } from "@/components/ui/screen";
import type { LegalSection } from "@/lib/legal";
import { Text, View } from "react-native";

export function LegalPage({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <Screen padTop={false}>
      <Text className="text-2xl font-bold text-black dark:text-white">{title}</Text>
      <Text className="text-black dark:text-white">{intro}</Text>
      {sections.map((s) => (
        <View key={s.title} className="gap-1 border-b border-gray-200 dark:border-green-950 pb-4">
          <Text className="text-lg font-bold text-black dark:text-white">{s.title}</Text>
          <Text className="leading-6 text-black dark:text-gray-200">{s.content}</Text>
        </View>
      ))}
    </Screen>
  );
}
