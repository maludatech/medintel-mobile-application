import { Button } from "@/components/ui/button";
import { Screen } from "@/components/ui/screen";
import { TextField } from "@/components/ui/text-field";
import { api } from "@/lib/api";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Text } from "react-native";

/** Reached via deep link: medintel://reset-password?token=...&email=... */
export default function ResetPassword() {
  const { token, email } = useLocalSearchParams<{ token?: string; email?: string }>();
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const invalid = !token || !email;

  const submit = async () => {
    if (password.length < 6) return setError("Password must be at least 6 characters");
    if (password !== confirm) return setError("Passwords do not match");
    setLoading(true);
    setError("");
    try {
      await api.resetPassword(email!, token!, password);
      Alert.alert("Password reset", "You can now sign in with your new password.");
      router.replace("/sign-in");
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <Text className="text-2xl font-bold text-black dark:text-white">Reset password</Text>
      {invalid ? (
        <>
          <Text className="text-red-500">This reset link is invalid or incomplete.</Text>
          <Button title="Request a new link" onPress={() => router.replace("/forgot-password")} />
        </>
      ) : (
        <>
          <TextField label="New password" value={password} onChangeText={setPassword} secureTextEntry />
          <TextField label="Confirm password" value={confirm} onChangeText={setConfirm} secureTextEntry error={error} />
          <Button title="Reset password" onPress={submit} loading={loading} />
        </>
      )}
    </Screen>
  );
}
