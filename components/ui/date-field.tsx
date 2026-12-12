import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { CalendarDays } from "lucide-react-native";
import { useState } from "react";
import { Platform, Pressable, Text, View } from "react-native";

type Props = {
  label: string;
  /** ISO date string YYYY-MM-DD, or "" when unset */
  value: string;
  onChange: (iso: string) => void;
  error?: string;
};

const toIso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

// Parse as local date (avoid UTC shift from Date.parse("YYYY-MM-DD"))
const fromIso = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
};

export function DateField({ label, value, onChange, error }: Props) {
  const [open, setOpen] = useState(false);
  const today = new Date();
  const current = value ? fromIso(value) : new Date(2000, 0, 1);

  const handle = (e: DateTimePickerEvent, date?: Date) => {
    if (Platform.OS === "android") setOpen(false);
    if (e.type === "set" && date) onChange(toIso(date));
  };

  return (
    <View className="gap-1">
      <Text className="text-sm font-bold text-black dark:text-white">{label}</Text>
      <Pressable
        onPress={() => setOpen((o) => !o)}
        className={`h-12 flex-row items-center justify-between rounded-xl border px-3 bg-gray-50 dark:bg-[#0A1809] ${
          error ? "border-red-500" : "border-gray-200 dark:border-green-900"
        }`}
      >
        <Text className={value ? "text-black dark:text-white" : "text-gray-400"}>
          {value
            ? fromIso(value).toLocaleDateString(undefined, {
                year: "numeric",
                month: "long",
                day: "numeric",
              })
            : "Select your date of birth"}
        </Text>
        <CalendarDays size={20} color="#22c55e" />
      </Pressable>
      {open ? (
        <DateTimePicker
          value={current}
          mode="date"
          display={Platform.OS === "ios" ? "spinner" : "default"}
          maximumDate={today}
          minimumDate={new Date(1900, 0, 1)}
          onChange={handle}
        />
      ) : null}
      {open && Platform.OS === "ios" ? (
        <Pressable onPress={() => setOpen(false)} className="self-end px-2 py-1">
          <Text className="font-bold text-green-600">Done</Text>
        </Pressable>
      ) : null}
      {error ? <Text className="text-xs text-red-500">{error}</Text> : null}
    </View>
  );
}
