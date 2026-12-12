import { Button } from "@/components/ui/button";
import { DateField } from "@/components/ui/date-field";
import { OptionPicker } from "@/components/ui/option-picker";
import { Screen } from "@/components/ui/screen";
import { TextField } from "@/components/ui/text-field";
import { api } from "@/lib/api";
import {
  bloodGroupOptions, booleanOptions, dietTypeOptions, exerciseLevelOptions,
  genderOptions, genotypeOptions,
} from "@/lib/constants";
import { User, useAuthStore } from "@/stores/useAuthStore";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert } from "react-native";

export default function EditProfile() {
  const { user, updateUser } = useAuthStore();
  const router = useRouter();
  const [v, setV] = useState({
    username: user?.username ?? "",
    dateOfBirth: user?.dateOfBirth?.slice(0, 10) ?? "",
    gender: user?.gender ?? "",
    bloodGroup: user?.bloodGroup ?? "",
    genotype: user?.genotype ?? "",
    smoking: user?.smoking ?? "no",
    alcohol: user?.alcohol ?? "no",
    exerciseLevel: user?.exerciseLevel ?? "none",
    dietType: user?.dietType ?? "balanced",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  if (!user) return null;
  const set = (k: keyof typeof v) => (val: string) => setV((p) => ({ ...p, [k]: val }));

  const save = async () => {
    if (!/^[a-zA-Z0-9_]{3,30}$/.test(v.username)) {
      setError("Username must be 3–30 letters, numbers or underscores");
      return;
    }
    if (v.password && v.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const { password, ...fields } = v;
      await api.updateProfile({
        userId: user.userId,
        ...fields,
        ...(password ? { password } : {}),
      });
      await updateUser({ ...fields, username: fields.username.toLowerCase() } as Partial<User>);
      router.back();
    } catch (e: any) {
      Alert.alert("Update failed", e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen padTop={false}>
      <TextField label="Username" value={v.username} onChangeText={set("username")} error={error} />
      <DateField label="Date of Birth" value={v.dateOfBirth} onChange={set("dateOfBirth")} />
      <OptionPicker label="Gender" options={genderOptions} value={v.gender} onChange={set("gender")} />
      <OptionPicker label="Blood Group" options={bloodGroupOptions} value={v.bloodGroup} onChange={set("bloodGroup")} />
      <OptionPicker label="Genotype" options={genotypeOptions} value={v.genotype} onChange={set("genotype")} />
      <OptionPicker label="Smoking" options={booleanOptions} value={v.smoking} onChange={set("smoking")} />
      <OptionPicker label="Alcohol" options={booleanOptions} value={v.alcohol} onChange={set("alcohol")} />
      <OptionPicker label="Exercise level" options={exerciseLevelOptions} value={v.exerciseLevel} onChange={set("exerciseLevel")} />
      <OptionPicker label="Diet" options={dietTypeOptions} value={v.dietType} onChange={set("dietType")} />
      <TextField label="New password (optional)" value={v.password} onChangeText={set("password")} secureTextEntry />
      <Button title="Save changes" onPress={save} loading={loading} />
    </Screen>
  );
}
