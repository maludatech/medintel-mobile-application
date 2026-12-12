import { Button } from "@/components/ui/button";
import { DateField } from "@/components/ui/date-field";
import { OptionPicker } from "@/components/ui/option-picker";
import { Screen } from "@/components/ui/screen";
import { TextField } from "@/components/ui/text-field";
import { api } from "@/lib/api";
import { bloodGroupOptions, genderOptions, genotypeOptions } from "@/lib/constants";
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Text } from "react-native";

const initial = {
  name: "", username: "", email: "", dateOfBirth: "",
  bloodGroup: "", genotype: "", gender: "", password: "", confirmPassword: "",
};

function validate(v: typeof initial) {
  const e: Partial<Record<keyof typeof initial, string>> = {};
  if (!v.name.trim()) e.name = "Full name is required";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = "Please enter a valid email address";
  if (v.username.length < 3) e.username = "Username must be at least 3 characters";
  else if (v.username.length > 30) e.username = "Username cannot exceed 30 characters";
  else if (!/^[a-zA-Z0-9_]+$/.test(v.username)) e.username = "Only letters, numbers, and underscores";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v.dateOfBirth) || isNaN(Date.parse(v.dateOfBirth)))
    e.dateOfBirth = "Date of birth is required";
  if (!v.bloodGroup) e.bloodGroup = "Blood group is required";
  if (!v.genotype) e.genotype = "Genotype is required";
  if (!v.gender) e.gender = "Gender is required";
  if (v.password.length < 6) e.password = "Password must be at least 6 characters";
  if (v.confirmPassword !== v.password) e.confirmPassword = "Passwords do not match";
  return e;
}

export default function SignUp() {
  const router = useRouter();
  const [v, setV] = useState(initial);
  const [errors, setErrors] = useState<ReturnType<typeof validate>>({});
  const [loading, setLoading] = useState(false);
  const set = (k: keyof typeof initial) => (val: string) => setV((p) => ({ ...p, [k]: val }));

  const submit = async () => {
    const e = validate(v);
    setErrors(e);
    if (Object.keys(e).length) return;
    setLoading(true);
    try {
      const { confirmPassword, ...body } = v;
      await api.signUp({ ...body, email: body.email.trim().toLowerCase() });
      Alert.alert("Account created", "You can now sign in.");
      router.replace("/sign-in");
    } catch (err: any) {
      Alert.alert("Sign up failed", err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <Text className="text-2xl font-bold text-black dark:text-white">Create your account</Text>
      <TextField label="Full Name" value={v.name} onChangeText={set("name")} autoCapitalize="words" error={errors.name} />
      <TextField label="Username" value={v.username} onChangeText={set("username")} error={errors.username} />
      <TextField label="Email" value={v.email} onChangeText={set("email")} keyboardType="email-address" error={errors.email} />
      <DateField label="Date of Birth" value={v.dateOfBirth} onChange={set("dateOfBirth")} error={errors.dateOfBirth} />
      <OptionPicker label="Gender" options={genderOptions} value={v.gender} onChange={set("gender")} error={errors.gender} />
      <OptionPicker label="Blood Group" options={bloodGroupOptions} value={v.bloodGroup} onChange={set("bloodGroup")} error={errors.bloodGroup} />
      <OptionPicker label="Genotype" options={genotypeOptions} value={v.genotype} onChange={set("genotype")} error={errors.genotype} />
      <TextField label="Password" value={v.password} onChangeText={set("password")} secureTextEntry error={errors.password} />
      <TextField label="Confirm Password" value={v.confirmPassword} onChangeText={set("confirmPassword")} secureTextEntry error={errors.confirmPassword} />
      <Text className="text-xs text-gray-500">
        By signing up you agree to our{" "}
        <Link href="/terms-of-service" className="font-bold text-green-600">Terms of Service</Link> and{" "}
        <Link href="/privacy-policy" className="font-bold text-green-600">Privacy Policy</Link>.
      </Text>
      <Button title="Sign Up" onPress={submit} loading={loading} />
      <Text className="text-center text-black dark:text-white">
        Already have an account? <Link href="/sign-in" className="text-green-600 font-bold">Sign in</Link>
      </Text>
    </Screen>
  );
}
