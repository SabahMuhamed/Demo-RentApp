import { router } from "expo-router";
import { View } from "react-native";

import AppHeader from "@/components/common/AppHeader";
import AppInput from "@/components/common/AppInput";
import AppScreen from "@/components/common/AppScreen";
import PrimaryButton from "@/components/common/PrimaryButton";

import { useAuth } from "@/context/AuthContext";

export default function RegisterScreen() {
  const { role, login } = useAuth();

  return (
    <AppScreen>
      <AppHeader
        title="Create Account"
        subtitle={`Register as ${
          role === "landlord" ? "Landlord" : "Tenant"
        }`}
      />

      <AppInput
        label="Full Name"
        placeholder="Enter your name"
      />

      <AppInput
        label="Email"
        placeholder="Enter your email"
      />

      <AppInput
        label="Phone Number"
        placeholder="Enter phone number"
        keyboardType="phone-pad"
      />

      <AppInput
        label="Password"
        placeholder="Create password"
        secureTextEntry
      />

      <View style={{ flex: 1 }} />

      <PrimaryButton
        title="Create Account"
        onPress={() => {
          login();

          if (role === "landlord") {
            router.replace("/(landlord)/(tabs)");
          } else {
            router.replace("/(tenant)/(tabs)");
          }
        }}
      />
    </AppScreen>
  );
}