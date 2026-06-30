import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import AppHeader from "@/components/common/AppHeader";
import AppInput from "@/components/common/AppInput";
import AppScreen from "@/components/common/AppScreen";
import PrimaryButton from "@/components/common/PrimaryButton";

import { useAuth } from "@/context/AuthContext";
import { Colors, Spacing } from "@/theme";

export default function LoginScreen() {
  const { role, login } = useAuth();

  return (
    <AppScreen>
      <AppHeader
        title="Welcome Back 👋"
        subtitle={`Sign in as ${
          role === "landlord" ? "Landlord" : "Tenant"
        }`}
      />

      <AppInput
        label="Email Address"
        placeholder="Enter your email"
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <AppInput
        label="Password"
        placeholder="Enter your password"
        secureTextEntry
      />

      <TouchableOpacity
        onPress={() => router.push("/forgot-password")}
      >
        <Text style={styles.forgot}>
          Forgot Password?
        </Text>
      </TouchableOpacity>

      <View style={{ flex: 1 }} />

      <PrimaryButton
        title="Sign In"
        onPress={() => {
          login();

          if (role === "landlord") {
            router.replace("/(landlord)/(tabs)");
          } else {
            router.replace("/(tenant)/(tabs)");
          }
        }}
      />

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Don't have an account?
        </Text>

        <TouchableOpacity
          onPress={() =>
            router.push("/(auth)/register")
          }
        >
          <Text style={styles.link}>
            Create Account
          </Text>
        </TouchableOpacity>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  forgot: {
    alignSelf: "flex-end",
    color: Colors.primary,
    fontWeight: "600",
  },

  footer: {
    marginTop: Spacing.lg,
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
  },

  footerText: {
    color: Colors.textSecondary,
  },

  link: {
    color: Colors.primary,
    fontWeight: "700",
  },
});