import {
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import {
  Download,
  Receipt,
  Share2,
} from "lucide-react-native";

import AppScreen from "@/components/common/AppScreen";
import AppText from "@/components/common/AppText";
import { Colors } from "@/theme";

const receipts = [
  {
    id: "R001",
    month: "June 2026",
    amount: "₹12,000",
    date: "05 Jun 2026",
  },
  {
    id: "R002",
    month: "May 2026",
    amount: "₹12,000",
    date: "05 May 2026",
  },
  {
    id: "R003",
    month: "April 2026",
    amount: "₹12,000",
    date: "05 Apr 2026",
  },
];

export default function ReceiptsScreen() {
  return (
    <AppScreen>
      <AppText variant="hero">
        Receipts
      </AppText>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: 24,
          paddingBottom: 40,
        }}
      >
        {receipts.map((receipt) => (
          <View
            key={receipt.id}
            style={styles.card}
          >
            <View style={styles.header}>
              <View style={styles.icon}>
                <Receipt
                  size={24}
                  color={Colors.primary}
                />
              </View>

              <View style={{ flex: 1 }}>
                <AppText variant="title">
                  {receipt.month}
                </AppText>

                <AppText>
                  Paid : {receipt.date}
                </AppText>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.row}>
              <AppText>Receipt No</AppText>

              <AppText
                style={styles.value}
              >
                {receipt.id}
              </AppText>
            </View>

            <View style={styles.row}>
              <AppText>Amount</AppText>

              <AppText
                style={styles.value}
              >
                {receipt.amount}
              </AppText>
            </View>

            <View style={styles.actions}>
              <TouchableOpacity
                style={styles.button}
              >
                <Download
                  size={18}
                  color="#fff"
                />

                <AppText
                  style={styles.buttonText}
                >
                  Download
                </AppText>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.shareButton}
              >
                <Share2
                  size={18}
                  color={Colors.primary}
                />

                <AppText
                  style={styles.shareText}
                >
                  Share
                </AppText>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 18,
    marginBottom: 18,
    elevation: 2,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
  },

  icon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#DBEAFE",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },

  divider: {
    height: 1,
    backgroundColor: "#E2E8F0",
    marginVertical: 16,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },

  value: {
    color: Colors.text,
    fontWeight: "700",
  },

  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },

  button: {
    flex: 1,
    backgroundColor: Colors.primary,
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    marginRight: 8,
  },

  buttonText: {
    color: "#fff",
    marginLeft: 8,
    fontWeight: "700",
  },

  shareButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: Colors.primary,
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    marginLeft: 8,
  },

  shareText: {
    color: Colors.primary,
    marginLeft: 8,
    fontWeight: "700",
  },
});
