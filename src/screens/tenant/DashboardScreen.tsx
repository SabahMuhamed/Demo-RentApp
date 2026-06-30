import { router } from "expo-router";
import {
    CalendarDays,
    CreditCard,
    Receipt,
    TriangleAlert,
} from "lucide-react-native";
import {
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View,
} from "react-native";

import AppScreen from "@/components/common/AppScreen";
import AppText from "@/components/common/AppText";
import { Colors } from "@/theme";

export default function DashboardScreen() {
  return (
    <AppScreen>
      <ScrollView showsVerticalScrollIndicator={false}>
        <AppText variant="hero">
          Good Morning 👋
        </AppText>

        <AppText style={styles.subtitle}>
          Alex Johnson
        </AppText>

        <View style={styles.summaryContainer}>
          <SummaryCard
            title="Current Rent"
            value="₹12,000"
          />

          <SummaryCard
            title="Due Date"
            value="5 July"
          />

          <SummaryCard
            title="Status"
            value="Pending"
          />

          <SummaryCard
            title="Receipts"
            value="12"
          />
        </View>

        <AppText
          variant="title"
          style={styles.section}
        >
          Quick Actions
        </AppText>

        <View style={styles.actions}>
          <ActionButton
            title="Pay Rent"
            icon={
              <CreditCard
                size={24}
                color={Colors.primary}
              />
            }
            onPress={() =>
              router.push("/(tenant)/payments")
            }
          />

          <ActionButton
            title="Bills"
            icon={
              <Receipt
                size={24}
                color={Colors.primary}
              />
            }
            onPress={() =>
              router.push("/(tenant)/(tabs)/bills")
            }
          />

          <ActionButton
            title="Complaint"
            icon={
              <TriangleAlert
                size={24}
                color={Colors.primary}
              />
            }
            onPress={() =>
              router.push("/(tenant)/(tabs)/complaints")
            }
          />

          <ActionButton
            title="Meeting"
            icon={
              <CalendarDays
                size={24}
                color={Colors.primary}
              />
            }
            onPress={() =>
              router.push("/(tenant)/(tabs)/meetings")
            }
          />
        </View>

        <AppText
          variant="title"
          style={styles.section}
        >
          Recent Payments
        </AppText>

        <PaymentCard
          month="June 2026"
          amount="₹12,000"
          status="Paid"
        />

        <PaymentCard
          month="May 2026"
          amount="₹12,000"
          status="Paid"
        />

        <AppText
          variant="title"
          style={styles.section}
        >
          Recent Complaints
        </AppText>

        <ComplaintCard
          title="Water Leakage"
          status="In Progress "
        />

        <ComplaintCard
          title="Electricity Issue"
          status="Resolved"
        />
      </ScrollView>
    </AppScreen>
  );
}

function SummaryCard({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <View style={styles.summaryCard}>
      <AppText
        variant="title"
        style={styles.summaryValue}
      >
        {value}
      </AppText>

      <AppText>{title}</AppText>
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
      style={styles.action}
      onPress={onPress}
    >
      {icon}

      <AppText style={styles.actionText}>
        {title}
      </AppText>
    </TouchableOpacity>
  );
}

function PaymentCard({
  month,
  amount,
  status,
}: any) {
  return (
    <View style={styles.listCard}>
      <View>
        <AppText variant="title">
          {month}
        </AppText>

        <AppText>{amount}</AppText>
      </View>

      <View
        style={[
          styles.badge,
          {
            backgroundColor: "#DCFCE7",
          },
        ]}
      >
        <AppText
          style={{
            color: "#15803D",
          }}
        >
          {status}
        </AppText>
      </View>
    </View>
  );
}

function ComplaintCard({
  title,
  status,
}: any) {
  return (
    <View style={styles.listCard}>
      <View>
        <AppText variant="title">
          {title}
        </AppText>
      </View>

      <View
        style={[
          styles.badge,
          {
            backgroundColor:
              status === "Resolved"
                ? "#DCFCE7"
                : "#DBEAFE",
          },
        ]}
      >
        <AppText
          style={{
            color:
              status === "Resolved"
                ? "#15803D"
                : Colors.primary,
          }}
        >
          {status}
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  subtitle: {
    marginTop: 6,
    marginBottom: 24,
  },

  summaryContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  summaryCard: {
    width: "48%",
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 18,
    marginBottom: 16,
    elevation: 2,
  },

  summaryValue: {
    marginBottom: 4,
  },

  section: {
    marginTop: 24,
    marginBottom: 16,
  },

  actions: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  action: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 18,
    paddingVertical: 24,
    alignItems: "center",
    marginBottom: 16,
    elevation: 2,
  },

  actionText: {
    marginTop: 10,
    color: Colors.text,
    fontWeight: "600",
  },

  listCard: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 2,
  },

  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
});