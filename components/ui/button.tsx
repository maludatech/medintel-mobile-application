import { ActivityIndicator, Pressable, Text } from "react-native";

type Props = {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: "primary" | "outline" | "danger" | "light" | "ghost";
};

export function Button({ title, onPress, loading, disabled, variant = "primary" }: Props) {
  const base = "h-12 rounded-xl flex-row items-center justify-center px-4";
  const styles = {
    primary: "bg-green-500 active:bg-green-600",
    outline: "border border-green-500 bg-transparent",
    danger: "bg-red-500 active:bg-red-600",
    light: "bg-white active:bg-green-50",
    ghost: "border border-white/70 bg-transparent",
  }[variant];
  const text =
    variant === "outline" || variant === "light" ? "text-green-600" : "text-white";
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      className={`${base} ${styles} ${disabled || loading ? "opacity-50" : ""}`}
    >
      {loading ? (
        <ActivityIndicator color={variant === "outline" ? "#22c55e" : "#fff"} />
      ) : (
        <Text className={`font-bold text-base ${text}`}>{title}</Text>
      )}
    </Pressable>
  );
}
