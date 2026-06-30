import { router } from "expo-router";
import {
    CalendarDays,
    CreditCard,
    Download,
    Receipt,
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

export default function BillDetailsScreen() {
  return (
    <AppScreen>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 40,
        }}
      >
        <View style={styles.header}>
          <View style={styles.icon}>
            <Receipt
              size={36}
              color={Colors.primary}
            />
          </View>

          <AppText variant="hero">
            July 2026
          </AppText>

          <AppText>
            Monthly Rent Invoice
          </AppText>
        </View>

        <View style={styles.card}>
          <Row
            label="Tenant"
            value="Alex Johnson"
          />

          <Row
            label="Room"
            value="A101"
          />

          <Row
            label="Bill No"
            value="#RB1025"
          />

          <Row
            label="Due Date"
            value="05 Jul 2026"
          />
        </View>

        <AppText
          variant="title"
          style={styles.section}
        >
          Charges
        </AppText>

        <View style={styles.card}>
          <Row
            label="Monthly Rent"
            value="₹12,000"
          />

          <Row
            label="Electricity"
            value="₹1,250"
          />

          <Row
            label="Water"
            value="₹500"
          />

          <Row
            label="Maintenance"
            value="₹350"
          />

          <View style={styles.divider} />

          <Row
            label="Total"
            value="₹14,100"
            bold
          />
        </View>

        <AppText
          variant="title"
          style={styles.section}
        >
          Status
        </AppText>

        <View style={styles.statusCard}>
          <CalendarDays
            size={24}
            color="#DC2626"
          />

          <View style={{ marginLeft: 12 }}>
            <AppText
              style={{
                color: "#DC2626",
                fontWeight: "700",
              }}
            >
              Payment Pending
            </AppText>

            <AppText>
              Due on 05 Jul 2026
            </AppText>
          </View>
        </View>

        <TouchableOpacity
          style={styles.payButton}
          onPress={() =>
            router.push("/(tenant)/payments")
          }
        >
          <CreditCard
            size={20}
            color="#fff"
          />

          <AppText style={styles.buttonText}>
            Pay Now
          </AppText>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.downloadButton}
        >
          <Download
            size={20}
            color={Colors.primary}
          />

          <AppText
            style={styles.downloadText}
          >
            Download Invoice
          </AppText>
        </TouchableOpacity>
      </ScrollView>
    </AppScreen>
  );
}

function Row({
  label,
  value,
  bold = false,
}: {
  label: string;
  value: string;
  bold?: boolean;
}) {
  return (
    <View style={styles.row}>
      <AppText>{label}</AppText>

      <AppText
        style={{
          color: Colors.text,
          fontWeight: bold ? "700" : "600",
        }}
      >
        {value}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: "center",
    marginBottom: 30,
  },

  icon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#DBEAFE",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },

  section: {
    marginBottom: 14,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 20,
    marginBottom: 24,
    elevation: 2,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
  },

  divider: {
    height: 1,
    backgroundColor: "#E2E8F0",
    marginVertical: 8,
  },

  statusCard: {
    backgroundColor: "#FEE2E2",
    borderRadius: 18,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },

  payButton: {
    height: 54,
    backgroundColor: Colors.primary,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    marginBottom: 16,
  },

  buttonText: {
    color: "#fff",
    marginLeft: 10,
    fontWeight: "700",
  },

  downloadButton: {
    height: 54,
    borderWidth: 1,
    borderColor: Colors.primary,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },

  downloadText: {
    marginLeft: 10,
    color: Colors.primary,
    fontWeight: "700",
  },
});