import { ChevronRight } from "lucide-react-native";
import { useState } from "react";
import { Alert, ScrollView, StyleSheet, Switch, TouchableOpacity, View } from "react-native";

import AppScreen from "@/components/common/AppScreen";
import AppText from "@/components/common/AppText";
import { Colors } from "@/theme";

export default function SettingsScreen() {
  const [notifications, setNotifications] = useState(true);
  const [whatsapp, setWhatsapp] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [biometric, setBiometric] = useState(false);

  return (
    <AppScreen>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        <AppText variant="hero">
          Settings
        </AppText>

        <View style={styles.section}>
          <SettingSwitch
            title="Push Notifications"
            value={notifications}
            onValueChange={setNotifications}
          />

          <SettingSwitch
            title="WhatsApp Reminders"
            value={whatsapp}
            onValueChange={setWhatsapp}
          />

          <SettingSwitch
            title="Dark Mode"
            value={darkMode}
            onValueChange={setDarkMode}
          />

          <SettingSwitch
            title="Biometric Login"
            value={biometric}
            onValueChange={setBiometric}
          />
        </View>

        <View style={styles.section}>
          <SettingButton
            title="Payment Settings"
          />

          <SettingButton
            title="Manage Properties"
          />

          <SettingButton
            title="Invite Property Manager"
          />

          <SettingButton
            title="Export Reports"
          />

          <SettingButton
            title="Download Receipts"
          />
        </View>

        <View style={styles.section}>
          <SettingButton
            title="Privacy Policy"
          />

          <SettingButton
            title="Terms & Conditions"
          />

          <SettingButton
            title="Help & Support"
          />

          <SettingButton
            title="About App"
          />
        </View>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() =>
            Alert.alert(
              "Demo",
              "Delete Account feature coming soon."
            )
          }
        >
          <AppText style={styles.deleteText}>
            Delete Account
          </AppText>
        </TouchableOpacity>

        <AppText style={styles.version}>
          RentFlow v1.0.0
        </AppText>
      </ScrollView>
    </AppScreen>
  );
}

function SettingSwitch({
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

function SettingButton({
  title,
}: {
  title: string;
}) {
  return (
    <TouchableOpacity
      style={styles.row}
    >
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
    backgroundColor: "#fff",
    borderRadius: 18,
    marginTop: 24,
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

  deleteButton: {
    marginTop: 30,
    backgroundColor: "#FEE2E2",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
  },

  deleteText: {
    color: "#DC2626",
    fontWeight: "700",
  },

  version: {
    marginTop: 30,
    textAlign: "center",
    color: "#94A3B8",
  },
});