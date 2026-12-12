import { Button } from "@/components/ui/button";
import { Screen } from "@/components/ui/screen";
import { TextField } from "@/components/ui/text-field";
import { api } from "@/lib/api";
import { APP_NAME } from "@/lib/constants";
import { useAuthStore } from "@/stores/useAuthStore";
import { Link } from "expo-router";
import { useState } from "react";
import { Text, View } from "react-native";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SignIn() {
  const signIn = useAuthStore((s) => s.signIn);
  const sessionExpired = useAuthStore((s) => s.sessionExpired);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    const e: typeof errors = {};
    if (!EMAIL_RE.test(email.trim())) e.email = "Please enter a valid email address";
    if (password.length < 6) e.password = "Password must be at least 6 characters";
    setErrors(e);
    if (Object.keys(e).length) return;

    setLoading(true);
    setServerError("");
    try {
      const { token, registrationDate } = await api.signIn(email, password);
      await signIn(token, registrationDate); // root layout redirects to dashboard
    } catch (err: any) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <View className="gap-1 mb-4">
        <Text className="text-3xl font-bold text-green-500">{APP_NAME}</Text>
        <Text className="text-black dark:text-white">Welcome back. Sign in to continue.</Text>
      </View>
      {sessionExpired ? (
        <Text className="rounded-xl bg-yellow-100 p-3 text-yellow-800">
          Your session has expired. Please sign in again.
        </Text>
      ) : null}
      <TextField label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoComplete="email" error={errors.email} />
      <TextField label="Password" value={password} onChangeText={setPassword} secureTextEntry error={errors.password} />
      {serverError ? <Text className="text-red-500">{serverError}</Text> : null}
      <Link href="/forgot-password" className="text-green-600 font-bold self-end">Forgot password?</Link>
      <Button title="Sign In" onPress={submit} loading={loading} />
      <Text className="text-center text-black dark:text-white">
        No account? <Link href="/sign-up" className="text-green-600 font-bold">Sign up</Link>
      </Text>
    </Screen>
  );
}
