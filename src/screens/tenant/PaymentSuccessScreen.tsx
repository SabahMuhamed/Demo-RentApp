import { router } from "expo-router";
import {
    CheckCircle2,
    Download,
    House,
    Receipt,
} from "lucide-react-native";
import {
    StyleSheet,
    TouchableOpacity,
    View,
} from "react-native";

import AppScreen from "@/components/common/AppScreen";
import AppText from "@/components/common/AppText";
import { Colors } from "@/theme";

export default function PaymentSuccessScreen() {
  return (
    <AppScreen>
      <View style={styles.container}>
        <View style={styles.successCircle}>
          <CheckCircle2
            size={80}
            color="#16A34A"
          />
        </View>

        <AppText variant="hero">
          Payment Successful
        </AppText>

        <AppText style={styles.subtitle}>
          Your rent payment has been completed successfully.
        </AppText>

        <View style={styles.card}>
          <Row
            label="Transaction ID"
            value="#TXN784562"
          />

          <Row
            label="Amount"
            value="₹14,100"
          />

          <Row
            label="Payment Method"
            value="UPI"
          />

          <Row
            label="Status"
            value="Successful"
          />

          <Row
            label="Date"
            value="05 Jul 2026"
          />
        </View>

        <TouchableOpacity
          style={styles.primaryButton}
        >
          <Download
            size={20}
            color="#fff"
          />

          <AppText style={styles.primaryText}>
            Download Receipt
          </AppText>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() =>
            router.push("/(tenant)/receipts")
          }
        >
          <Receipt
            size={20}
            color={Colors.primary}
          />

          <AppText style={styles.secondaryText}>
            View All Receipts
          </AppText>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.homeButton}
          onPress={() =>
            router.replace("/(tenant)/(tabs)")
          }
        >
          <House
            size={20}
            color={Colors.primary}
          />

          <AppText style={styles.secondaryText}>
            Back to Dashboard
          </AppText>
        </TouchableOpacity>
      </View>
    </AppScreen>
  );
}

function Row({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <View style={styles.row}>
      <AppText>{label}</AppText>

      <AppText
        style={{
          color: Colors.text,
          fontWeight: "700",
        }}
      >
        {value}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },

  successCircle: {
    alignItems: "center",
    marginBottom: 20,
  },

  subtitle: {
    textAlign: "center",
    marginTop: 10,
    marginBottom: 30,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 20,
    marginBottom: 30,
    elevation: 2,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },

  primaryButton: {
    height: 54,
    borderRadius: 14,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    marginBottom: 14,
  },

  primaryText: {
    color: "#fff",
    marginLeft: 10,
    fontWeight: "700",
  },

  secondaryButton: {
    height: 54,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    marginBottom: 14,
  },

  homeButton: {
    height: 54,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },

  secondaryText: {
    marginLeft: 10,
    color: Colors.primary,
    fontWeight: "700",
  },
});