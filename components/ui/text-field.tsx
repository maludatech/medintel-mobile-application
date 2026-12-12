import { Text, TextInput, TextInputProps, View } from "react-native";

type Props = TextInputProps & { label: string; error?: string };

export function TextField({ label, error, ...props }: Props) {
  return (
    <View className="gap-1">
      <Text className="text-sm font-bold text-black dark:text-white">{label}</Text>
      <TextInput
        placeholderTextColor="#9ca3af"
        autoCapitalize="none"
        className={`h-12 rounded-xl border px-3 text-black dark:text-white bg-gray-50 dark:bg-[#0A1809] ${
          error ? "border-red-500" : "border-gray-200 dark:border-green-900"
        }`}
        {...props}
      />
      {error ? <Text className="text-xs text-red-500">{error}</Text> : null}
    </View>
  );
}
