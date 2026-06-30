import { router, useLocalSearchParams } from "expo-router";
import {
    CalendarDays,
    CreditCard,
    House,
    Mail,
    Pencil,
    Phone,
    Receipt
} from "lucide-react-native";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";

import AppScreen from "@/components/common/AppScreen";
import AppText from "@/components/common/AppText";
import { Colors } from "@/theme";

export default function TenantDetailsScreen() {
  const { id } = useLocalSearchParams();

  return (
    <AppScreen>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <AppText style={styles.avatarText}>A</AppText>
          </View>

          <AppText variant="hero">Alex Johnson</AppText>

          <AppText>Tenant ID : {id}</AppText>

          <View style={styles.status}>
            <AppText
              style={{
                color: "#15803D",
                fontWeight: "700",
              }}
            >
              Active
            </AppText>
          </View>
        </View>

        <Section title="Contact Information">

          <InfoRow
            icon={<Phone size={20} color={Colors.primary} />}
            label="Phone"
            value="+91 9876543210"
          />

          <InfoRow
            icon={<Mail size={20} color={Colors.primary} />}
            label="Email"
            value="alex@email.com"
          />

          <InfoRow
            icon={<House size={20} color={Colors.primary} />}
            label="Room"
            value="A101"
          />

        </Section>

        <Section title="Rent Details">

          <InfoRow
            icon={<Receipt size={20} color={Colors.primary} />}
            label="Monthly Rent"
            value="₹12,000"
          />

          <InfoRow
            icon={<CreditCard size={20} color={Colors.primary} />}
            label="Current Status"
            value="Paid"
          />

          <InfoRow
            icon={<CalendarDays size={20} color={Colors.primary} />}
            label="Lease Started"
            value="January 2025"
          />

        </Section>

        <Section title="Quick Actions">

          <ActionButton
            title="View Bills"
            onPress={() =>
              router.push("/(landlord)/(tabs)/bills")
            }
          />

          <ActionButton
            title="Schedule Meeting"
            onPress={() =>
              router.push("/(landlord)/meetings")
            }
          />

          <ActionButton
            title="Maintenance History"
            onPress={() =>
              router.push("/(landlord)/(tabs)/maintenance")
            }
          />

          <ActionButton
            title="Payment History"
            onPress={() =>
              router.push("/(landlord)/(tabs)/bills")
            }
          />

          <ActionButton
            title="Edit Tenant"
            icon={<Pencil size={20} color="#fff" />}
            onPress={() => {}}
          />

        </Section>

        <View style={{ height: 30 }} />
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
      <AppText variant="title">{title}</AppText>

      <View style={styles.card}>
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

function ActionButton({
  title,
  icon,
  onPress,
}: any) {
  return (
    <TouchableOpacity
      style={styles.button}
      onPress={onPress}
    >
      {icon}

      <AppText
        style={{
          color: "#fff",
          marginLeft: icon ? 8 : 0,
          fontWeight: "700",
        }}
      >
        {title}
      </AppText>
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
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#DBEAFE",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 18,
  },

  avatarText: {
    fontSize: 36,
    fontWeight: "700",
    color: Colors.primary,
  },

  status: {
    marginTop: 16,
    backgroundColor: "#DCFCE7",
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },

  card: {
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

  button: {
    height: 52,
    backgroundColor: Colors.primary,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 14,
    flexDirection: "row",
  },
});