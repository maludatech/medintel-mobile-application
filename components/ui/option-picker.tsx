import { Pressable, Text, View } from "react-native";
import type { Option } from "@/lib/constants";

type Props = {
  label: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  error?: string;
};

export function OptionPicker({ label, options, value, onChange, error }: Props) {
  return (
    <View className="gap-1">
      <Text className="text-sm font-bold text-black dark:text-white">{label}</Text>
      <View className="flex-row flex-wrap gap-2">
        {options.map((o) => {
          const active = o.value === value;
          return (
            <Pressable
              key={o.value}
              onPress={() => onChange(o.value)}
              className={`px-4 py-2 rounded-full border ${
                active
                  ? "bg-green-500 border-green-500"
                  : "border-gray-300 dark:border-green-900"
              }`}
            >
              <Text className={active ? "text-white font-bold" : "text-black dark:text-white"}>
                {o.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
      {error ? <Text className="text-xs text-red-500">{error}</Text> : null}
    </View>
  );
}
