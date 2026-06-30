import { ChevronRight } from "lucide-react-native";
import { useState } from "react";
import {
    Alert,
    ScrollView,
    StyleSheet,
    Switch,
    TouchableOpacity,
    View,
} from "react-native";

import AppScreen from "@/components/common/AppScreen";
import AppText from "@/components/common/AppText";
import { Colors } from "@/theme";

export default function SettingsScreen() {
  const [notifications, setNotifications] =
    useState(true);

  const [whatsappReminder, setWhatsappReminder] =
    useState(true);

  const [biometric, setBiometric] =
    useState(false);

  const [darkMode, setDarkMode] =
    useState(false);

  return (
    <AppScreen>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 40,
        }}
      >
        <AppText variant="hero">
          Settings
        </AppText>

        <View style={styles.section}>
          <SwitchRow
            title="Push Notifications"
            value={notifications}
            onValueChange={setNotifications}
          />

          <SwitchRow
            title="WhatsApp Reminders"
            value={whatsappReminder}
            onValueChange={setWhatsappReminder}
          />

          <SwitchRow
            title="Biometric Login"
            value={biometric}
            onValueChange={setBiometric}
          />

          <SwitchRow
            title="Dark Mode"
            value={darkMode}
            onValueChange={setDarkMode}
          />
        </View>

        <View style={styles.section}>
          <MenuRow title="Payment Methods" />

          <MenuRow title="Download Receipts" />

          <MenuRow title="Privacy Policy" />

          <MenuRow title="Terms & Conditions" />

          <MenuRow title="Help & Support" />

          <MenuRow title="About App" />
        </View>

        <TouchableOpacity
          style={styles.logoutButton}
          onPress={() =>
            Alert.alert(
              "Logout",
              "Logout feature (Demo)"
            )
          }
        >
          <AppText style={styles.logoutText}>
            Logout
          </AppText>
        </TouchableOpacity>

        <AppText style={styles.version}>
          RentFlow v1.0.0
        </AppText>
      </ScrollView>
    </AppScreen>
  );
}

function SwitchRow({
  title,
  value,
  onValueChange,
}: any) {
  return (
    <View style={styles.row}>
      <AppText
        style={{
          color: Colors.text,
          fontWeight: "600",
        }}
      >
        {title}
      </AppText>

      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{
          false: "#CBD5E1",
          true: Colors.primary,
        }}
      />
    </View>
  );
}

function MenuRow({
  title,
}: {
  title: string;
}) {
  return (
    <TouchableOpacity style={styles.row}>
      <AppText
        style={{
          color: Colors.text,
          fontWeight: "600",
        }}
      >
        {title}
      </AppText>

      <ChevronRight
        size={20}
        color="#94A3B8"
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: 24,
    backgroundColor: "#fff",
    borderRadius: 18,
    paddingHorizontal: 20,
    elevation: 2,
  },

  row: {
    minHeight: 60,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },

  logoutButton: {
    marginTop: 30,
    height: 54,
    borderRadius: 14,
    backgroundColor: "#FEE2E2",
    justifyContent: "center",
    alignItems: "center",
  },

  logoutText: {
    color: "#DC2626",
    fontWeight: "700",
  },

  version: {
    marginTop: 30,
    textAlign: "center",
    color: "#94A3B8",
  },
});