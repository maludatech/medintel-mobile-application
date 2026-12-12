import { Button } from "@/components/ui/button";
import { Screen } from "@/components/ui/screen";
import { TextField } from "@/components/ui/text-field";
import { api } from "@/lib/api";
import { Link } from "expo-router";
import { useState } from "react";
import { Text } from "react-native";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await api.forgotPassword(email);
      setMessage(res.message);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <Text className="text-2xl font-bold text-black dark:text-white">Forgot password</Text>
      <Text className="text-black dark:text-white">
        Enter your email and we&apos;ll send you a link to reset your password.
      </Text>
      <TextField label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" error={error} />
      {message ? <Text className="text-green-600">{message}</Text> : null}
      <Button title="Send reset link" onPress={submit} loading={loading} />
      <Link href="/sign-in" className="text-green-600 font-bold text-center">Back to sign in</Link>
    </Screen>
  );
}
