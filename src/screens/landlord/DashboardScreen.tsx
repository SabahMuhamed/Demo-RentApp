import { router } from "expo-router";
import {
    CalendarDays,
    MessageCircle,
    Plus,
    Receipt,
    Users,
    Wrench,
} from "lucide-react-native";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";

import AppScreen from "@/components/common/AppScreen";
import AppText from "@/components/common/AppText";
import { Colors } from "@/theme";

export default function DashboardScreen() {
  return (
    <AppScreen>
      <ScrollView showsVerticalScrollIndicator={false}>
        <AppText variant="hero">Good Morning 👋</AppText>

        <AppText style={styles.subtitle}>
          John Smith
        </AppText>

        <View style={styles.summaryContainer}>
          <SummaryCard
            title="Tenants"
            value="24"
            icon={<Users size={26} color={Colors.primary} />}
          />

          <SummaryCard
            title="Due Bills"
            value="₹48K"
            icon={<Receipt size={26} color={Colors.primary} />}
          />

          <SummaryCard
            title="Collected"
            value="₹1.52L"
            icon={<Receipt size={26} color={Colors.primary} />}
          />

          <SummaryCard
            title="Maintenance"
            value="6"
            icon={<Wrench size={26} color={Colors.primary} />}
          />
        </View>

        <AppText variant="title" style={styles.section}>
          Quick Actions
        </AppText>

        <View style={styles.actions}>
          <ActionButton
            title="Add Tenant"
            icon={<Plus size={24} color={Colors.primary} />}
            onPress={() => router.push("/(landlord)/tenant/add")}
          />

          <ActionButton
            title="Bills"
            icon={<Receipt size={24} color={Colors.primary} />}
            onPress={() => router.push("/(landlord)/(tabs)/bills")}
          />

          <ActionButton
            title="Meetings"
            icon={<CalendarDays size={24} color={Colors.primary} />}
            onPress={() => router.push("/(landlord)/meetings")}
          />

          <ActionButton
            title="Reminder"
            icon={<MessageCircle size={24} color={Colors.primary} />}
            onPress={() => {}}
          />
        </View>

        <AppText variant="title" style={styles.section}>
          Recent Payments
        </AppText>

        <PaymentCard
          tenant="Alex Johnson"
          amount="₹12,000"
          status="Paid "
        />

        <PaymentCard
          tenant="Emma Wilson"
          amount="₹10,000"
          status="Paid "
        />

        <PaymentCard
          tenant="Michael Lee"
          amount="₹9,500"
          status="Pending "
        />

        <AppText variant="title" style={styles.section}>
          Upcoming Meetings
        </AppText>

        <MeetingCard
          tenant="Alex Johnson"
          date="Tomorrow"
          time="11:00 AM"
        />

        <MeetingCard
          tenant="Emma Wilson"
          date="Friday"
          time="4:00 PM"
        />
      </ScrollView>
    </AppScreen>
  );
}

function SummaryCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <View style={styles.summaryCard}>
      {icon}

      <AppText variant="title" style={styles.summaryValue}>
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
}: {
  title: string;
  icon: React.ReactNode;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.action} onPress={onPress}>
      {icon}

      <AppText style={styles.actionText}>
        {title}
      </AppText>
    </TouchableOpacity>
  );
}

function PaymentCard({
  tenant,
  amount,
  status,
}: {
  tenant: string;
  amount: string;
  status: string;
}) {
  return (
    <View style={styles.listCard}>
      <View>
        <AppText variant="title">{tenant}</AppText>

        <AppText>{amount}</AppText>
      </View>

      <View
        style={[
          styles.badge,
          {
            backgroundColor:
              status === "Paid" ? "#DCFCE7" : "#FEF3C7",
          },
        ]}
      >
        <AppText
          style={{
            color:
              status === "Paid" ? "#15803D" : "#B45309",
          }}
        >
          {status}
        </AppText>
      </View>
    </View>
  );
}

function MeetingCard({
  tenant,
  date,
  time,
}: {
  tenant: string;
  date: string;
  time: string;
}) {
  return (
    <View style={styles.listCard}>
      <View>
        <AppText variant="title">{tenant}</AppText>

        <AppText>
          {date} • {time}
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
    marginTop: 12,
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
    paddingVertical: 24,
    alignItems: "center",
    borderRadius: 18,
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
    padding: 18,
    borderRadius: 18,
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