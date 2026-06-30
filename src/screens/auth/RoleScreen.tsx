import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";

import { Building2, House } from "lucide-react-native";

import RoleCard from "@/components/auth/RoleCard";
import AppScreen from "@/components/common/AppScreen";
import AppText from "@/components/common/AppText";
import PrimaryButton from "@/components/common/PrimaryButton";

import { useAuth } from "@/context/AuthContext";
import { Colors } from "@/theme";



export default function RoleScreen() {
  const [selectedRole, setSelectedRole] = useState<
    "landlord" | "tenant" | null
  >(null);

  const { setRole } = useAuth();

  return (
    <AppScreen>
      <View style={styles.content}>
        <AppText variant="hero">
          Welcome 👋
        </AppText>

        <AppText style={styles.subtitle}>
          Choose how you'd like to use RentApp
        </AppText>

        <View style={styles.cards}>
          <RoleCard
  title="Landlord"
  description="Manage tenants, rent payments, maintenance requests and meetings."
  icon={
    <Building2
      size={28}
      color={Colors.primary}
    />
  }
  selected={selectedRole === "landlord"}
  onPress={() => {
    setSelectedRole("landlord");
    setRole("landlord");
  }}
/>
        

          <RoleCard
  title="Tenant"
  description="Pay rent, raise complaints, download receipts and schedule meetings."
  icon={
    <House
      size={28}
      color={Colors.primary}
    />
  }
  selected={selectedRole === "tenant"}
  onPress={() => {
    setSelectedRole("tenant");
    setRole("tenant");
  }}
/>
        </View>
      </View>

      <PrimaryButton
        title="Continue"
        disabled={!selectedRole}
        onPress={() => router.push("/(auth)/login")}
      />
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    paddingTop: 20,
  },

  subtitle: {
    marginTop: 10,
    marginBottom: 36,
  },

  cards: {
    marginTop: 10,
  },
});