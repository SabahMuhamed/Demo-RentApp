import { router } from "expo-router";
import { Plus } from "lucide-react-native";
import { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View,
} from "react-native";

import AppScreen from "@/components/common/AppScreen";
import AppText from "@/components/common/AppText";
import { Colors } from "@/theme";

const dueBills = [
  {
    id: "B001",
    tenant: "Emma Wilson",
    room: "A102",
    amount: "₹10,000",
    month: "June 2026",
  },
  {
    id: "B002",
    tenant: "Michael Lee",
    room: "A103",
    amount: "₹9,500",
    month: "June 2026",
  },
];

const paidBills = [
  {
    id: "B003",
    tenant: "Alex Johnson",
    room: "A101",
    amount: "₹12,000",
    month: "June 2026",
  },
  {
    id: "B004",
    tenant: "Sophia Brown",
    room: "B201",
    amount: "₹11,000",
    month: "June 2026",
  },
];

export default function BillsScreen() {
  const [tab, setTab] = useState<"due" | "paid">("due");

  const data = tab === "due" ? dueBills : paidBills;

  return (
    <AppScreen>
      <View style={styles.header}>
        <AppText variant="hero">Bills</AppText>

        <TouchableOpacity
          style={styles.addButton}
          onPress={() => router.push("/(landlord)/bill/create")}
        >
          <Plus color="#fff" size={22} />
        </TouchableOpacity>
      </View>

      <View style={styles.tabs}>
        <TouchableOpacity
          style={[
            styles.tab,
            tab === "due" && styles.activeTab,
          ]}
          onPress={() => setTab("due")}
        >
          <AppText
            style={[
              styles.tabText,
              tab === "due" && styles.activeText,
            ]}
          >
            Due Bills
          </AppText>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tab,
            tab === "paid" && styles.activeTab,
          ]}
          onPress={() => setTab("paid")}
        >
          <AppText
            style={[
              styles.tabText,
              tab === "paid" && styles.activeText,
            ]}
          >
            Paid Bills
          </AppText>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 40,
        }}
      >
        {data.map((bill) => (
          <TouchableOpacity
            key={bill.id}
            style={styles.card}
          >
            <View style={styles.top}>
              <AppText variant="title">
                {bill.tenant}
              </AppText>

              <View
                style={[
                  styles.badge,
                  {
                    backgroundColor:
                      tab === "paid"
                        ? "#DCFCE7"
                        : "#FEE2E2",
                  },
                ]}
              >
                <AppText
                  style={{
                    color:
                      tab === "paid"
                        ? "#15803D"
                        : "#DC2626",
                    fontWeight: "700",
                  }}
                >
                  {tab === "paid"
                    ? "Paid"
                    : "Due"}
                </AppText>
              </View>
            </View>

            <Info
              label="Room"
              value={bill.room}
            />

            <Info
              label="Month"
              value={bill.month}
            />

            <Info
              label="Amount"
              value={bill.amount}
            />

            <TouchableOpacity
              style={styles.button}
            >
              <AppText
                style={styles.buttonText}
              >
                View Bill
              </AppText>
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </AppScreen>
  );
}

function Info({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <View style={styles.infoRow}>
      <AppText>{label}</AppText>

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

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  addButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  tabs: {
    flexDirection: "row",
    backgroundColor: "#E2E8F0",
    borderRadius: 14,
    padding: 4,
    marginBottom: 20,
  },

  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
    borderRadius: 10,
  },

  activeTab: {
    backgroundColor: "#fff",
  },

  tabText: {
    color: "#64748B",
  },

  activeText: {
    color: Colors.primary,
    fontWeight: "700",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 18,
    marginBottom: 18,
    elevation: 2,
  },

  top: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 18,
    alignItems: "center",
  },

  badge: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },

  button: {
    marginTop: 18,
    backgroundColor: Colors.primary,
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "700",
  },
});