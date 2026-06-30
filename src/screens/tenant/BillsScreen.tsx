import { router } from "expo-router";
import { Receipt } from "lucide-react-native";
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
    id: "1",
    month: "July 2026",
    amount: "₹12,000",
    dueDate: "05 Jul 2026",
    status: "Pending",
  },
];

const paidBills = [
  {
    id: "2",
    month: "June 2026",
    amount: "₹12,000",
    dueDate: "05 Jun 2026",
    status: "Paid",
  },
  {
    id: "3",
    month: "May 2026",
    amount: "₹12,000",
    dueDate: "05 May 2026",
    status: "Paid",
  },
];

export default function BillsScreen() {
  const [tab, setTab] = useState<"due" | "paid">("due");

  const bills = tab === "due" ? dueBills : paidBills;

  return (
    <AppScreen>
      <AppText variant="hero">
        Bills
      </AppText>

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
            Due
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
            Paid
          </AppText>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
      >
        {bills.map((bill) => (
          <TouchableOpacity
            key={bill.id}
            style={styles.card}
            onPress={() =>
              router.push("/(tenant)/bill/details")
            }
          >
            <View style={styles.icon}>
              <Receipt
                size={26}
                color={Colors.primary}
              />
            </View>

            <View style={{ flex: 1 }}>
              <AppText variant="title">
                {bill.month}
              </AppText>

              <AppText>
                Due Date : {bill.dueDate}
              </AppText>

              <AppText>
                Amount : {bill.amount}
              </AppText>
            </View>

            <View
              style={[
                styles.badge,
                {
                  backgroundColor:
                    bill.status === "Paid"
                      ? "#DCFCE7"
                      : "#FEE2E2",
                },
              ]}
            >
              <AppText
                style={{
                  color:
                    bill.status === "Paid"
                      ? "#15803D"
                      : "#DC2626",
                  fontWeight: "700",
                }}
              >
                {bill.status}
              </AppText>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  tabs: {
    flexDirection: "row",
    backgroundColor: "#E2E8F0",
    borderRadius: 14,
    padding: 4,
    marginVertical: 24,
  },

  tab: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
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
    marginBottom: 16,
    elevation: 2,
    flexDirection: "row",
    alignItems: "center",
  },

  icon: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "#DBEAFE",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },

  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
});