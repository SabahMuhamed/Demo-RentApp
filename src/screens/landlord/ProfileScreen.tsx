import { router } from "expo-router";
import {
    Bell,
    Building2,
    House,
    LogOut,
    Mail,
    Pencil,
    Phone,
    Settings,
} from "lucide-react-native";
import { Alert, ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";

import AppScreen from "@/components/common/AppScreen";
import AppText from "@/components/common/AppText";
import { Colors } from "@/theme";

export default function ProfileScreen() {
  function logout() {
    Alert.alert(
      "Logout",
      "Are you sure?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Logout",
          onPress: () => router.replace("/auth/role"),
        },
      ]
    );
  }

  return (
    <AppScreen>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 40,
        }}
      >
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <AppText style={styles.avatarText}>
              J
            </AppText>
          </View>

          <AppText variant="hero">
            John Smith
          </AppText>

          <AppText>
            Landlord
          </AppText>

          <TouchableOpacity style={styles.editButton}>
            <Pencil
              size={18}
              color={Colors.primary}
            />

            <AppText
              style={{
                marginLeft: 8,
                color: Colors.primary,
                fontWeight: "600",
              }}
            >
              Edit Profile
            </AppText>
          </TouchableOpacity>
        </View>

        <Section title="Personal Information">

          <InfoRow
            icon={<Phone size={20} color={Colors.primary} />}
            label="Phone"
            value="+91 9876543210"
          />

          <InfoRow
            icon={<Mail size={20} color={Colors.primary} />}
            label="Email"
            value="john@email.com"
          />

          <InfoRow
            icon={<Building2 size={20} color={Colors.primary} />}
            label="Properties"
            value="2"
          />

          <InfoRow
            icon={<House size={20} color={Colors.primary} />}
            label="Tenants"
            value="24"
          />

        </Section>

        <Section title="More">

          <MenuButton
            icon={<Bell size={20} color={Colors.primary} />}
            title="Notifications"
          />

          <MenuButton
            icon={<Settings size={20} color={Colors.primary} />}
            title="Settings"
            onPress={() =>
              router.push("/(landlord)/settings")
            }
          />

          <MenuButton
            icon={<LogOut size={20} color="#DC2626" />}
            title="Logout"
            danger
            onPress={logout}
          />

        </Section>
      </ScrollView>
    </AppScreen>
  );
}

function Section({
  title,
  children,
}: any) {
  return (
    <View style={{ marginTop: 24 }}>
      <AppText variant="title">
        {title}
      </AppText>

      <View style={styles.section}>
        {children}
      </View>
    </View>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: any) {
  return (
    <View style={styles.row}>
      <View style={styles.left}>
        {icon}

        <AppText style={styles.label}>
          {label}
        </AppText>
      </View>

      <AppText
        style={{
          color: Colors.text,
          fontWeight: "600",
        }}
      >
        {value}
      </AppText>
    </View>
  );
}

function MenuButton({
  icon,
  title,
  danger = false,
  onPress,
}: any) {
  return (
    <TouchableOpacity
      style={styles.menu}
      onPress={onPress}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        {icon}

        <AppText
          style={{
            marginLeft: 14,
            color: danger
              ? "#DC2626"
              : Colors.text,
            fontWeight: "600",
          }}
        >
          {title}
        </AppText>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  profileCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    elevation: 2,
  },

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#DBEAFE",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 18,
  },

  avatarText: {
    fontSize: 38,
    fontWeight: "700",
    color: Colors.primary,
  },

  editButton: {
    flexDirection: "row",
    marginTop: 18,
    alignItems: "center",
  },

  section: {
    marginTop: 12,
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 20,
    elevation: 2,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
  },

  left: {
    flexDirection: "row",
    alignItems: "center",
  },

  label: {
    marginLeft: 12,
    color: Colors.text,
    fontWeight: "600",
  },

  menu: {
    height: 56,
    justifyContent: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },
});