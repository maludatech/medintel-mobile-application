import { Eye, EyeOff } from "lucide-react-native";
import { useState } from "react";
import { Pressable, Text, TextInput, TextInputProps, View } from "react-native";

type Props = TextInputProps & { label: string; error?: string };

export function TextField({ label, error, secureTextEntry, ...props }: Props) {
  const [hidden, setHidden] = useState(true);
  const isPassword = !!secureTextEntry;

  return (
    <View className="gap-1">
      <Text className="text-sm font-bold text-black dark:text-white">{label}</Text>
      <View className="justify-center">
        <TextInput
          placeholderTextColor="#9ca3af"
          autoCapitalize="none"
          secureTextEntry={isPassword && hidden}
          className={`h-12 rounded-xl border px-3 text-black dark:text-white bg-gray-50 dark:bg-[#0A1809] ${
            isPassword ? "pr-12" : ""
          } ${error ? "border-red-500" : "border-gray-200 dark:border-green-900"}`}
          {...props}
        />
        {isPassword ? (
          <Pressable
            onPress={() => setHidden((h) => !h)}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel={hidden ? "Show password" : "Hide password"}
            className="absolute right-3"
          >
            {hidden ? (
              <Eye size={20} color="#9ca3af" />
            ) : (
              <EyeOff size={20} color="#22c55e" />
            )}
          </Pressable>
        ) : null}
      </View>
      {error ? <Text className="text-xs text-red-500">{error}</Text> : null}
    </View>
  );
}
