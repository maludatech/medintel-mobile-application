import { Button } from "@/components/ui/button";
import { Card, Screen } from "@/components/ui/screen";
import { TextField } from "@/components/ui/text-field";
import { api } from "@/lib/api";
import { OptionPicker } from "@/components/ui/option-picker";
import { useAuthStore } from "@/stores/useAuthStore";
import { ThemePreference, useThemeStore } from "@/stores/useThemeStore";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, Text, View } from "react-native";

const Row = ({ k, v }: { k: string; v?: string }) => (
  <View className="flex-row justify-between">
    <Text className="text-gray-500">{k}</Text>
    <Text className="text-black dark:text-white capitalize">{v || "—"}</Text>
  </View>
);

export default function Profile() {
  const { user, signOut } = useAuthStore();
  const router = useRouter();
  const { preference, setPreference } = useThemeStore();
  const [confirming, setConfirming] = useState(false);
  const [password, setPassword] = useState("");
  const [deleting, setDeleting] = useState(false);
  if (!user) return null;

  const confirmDelete = () =>
    Alert.alert(
      "Delete account?",
      "This permanently deletes your account and cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: "destructive", onPress: deleteAccount },
      ],
    );

  const deleteAccount = async () => {
    setDeleting(true);
    try {
      await api.deleteAccount(user.userId, password);
      await signOut();
    } catch (e: any) {
      Alert.alert("Could not delete account", e.message);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Screen>
      <Text className="text-2xl font-bold text-black dark:text-white">{user.name}</Text>
      <Text className="text-gray-500">@{user.username} · {user.email}</Text>
      <Card>
        <Row k="Date of birth" v={user.dateOfBirth?.slice(0, 10)} />
        <Row k="Gender" v={user.gender} />
        <Row k="Blood group" v={user.bloodGroup} />
        <Row k="Genotype" v={user.genotype} />
        <Row k="Smoking" v={user.smoking} />
        <Row k="Alcohol" v={user.alcohol} />
        <Row k="Exercise" v={user.exerciseLevel} />
        <Row k="Diet" v={user.dietType} />
        <Row k="Member since" v={user.registrationDate?.slice(0, 10)} />
      </Card>
      <Card>
        <OptionPicker
          label="Appearance"
          options={[
            { value: "system", label: "System" },
            { value: "light", label: "Light" },
            { value: "dark", label: "Dark" },
          ]}
          value={preference}
          onChange={(v) => setPreference(v as ThemePreference)}
        />
      </Card>
      <Button title="Edit profile" onPress={() => router.push("/edit-profile")} />
      <Button title="Sign out" variant="outline" onPress={signOut} />
      {confirming ? (
        <Card>
          <Text className="text-red-500 font-bold">Delete account permanently</Text>
          <TextField label="Confirm password" value={password} onChangeText={setPassword} secureTextEntry />
          <Button title="Delete my account" variant="danger" onPress={confirmDelete} loading={deleting} disabled={!password} />
          <Button title="Cancel" variant="outline" onPress={() => setConfirming(false)} />
        </Card>
      ) : (
        <Button title="Delete account" variant="danger" onPress={() => setConfirming(true)} />
      )}
      <View className="flex-row justify-center gap-6 pt-2">
        <Pressable onPress={() => router.push("/terms-of-service")}>
          <Text className="text-green-600 font-bold">Terms of Service</Text>
        </Pressable>
        <Pressable onPress={() => router.push("/privacy-policy")}>
          <Text className="text-green-600 font-bold">Privacy Policy</Text>
        </Pressable>
      </View>
    </Screen>
  );
}
