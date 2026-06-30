import { router } from "expo-router";
import {
    CreditCard,
    Landmark,
    ShieldCheck,
    Smartphone,
    Wallet,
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

export default function PaymentsScreen() {
  return (
    <AppScreen>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        <AppText variant="hero">
          Rent Payment
        </AppText>

        <View style={styles.billCard}>
          <AppText variant="title">
            Amount Due
          </AppText>

          <AppText style={styles.amount}>
            ₹14,100
          </AppText>

          <AppText>
            Due Date : 05 Jul 2026
          </AppText>
        </View>

        <AppText
          variant="title"
          style={styles.section}
        >
          Choose Payment Method
        </AppText>

        <PaymentMethod
          icon={<Smartphone size={24} color={Colors.primary} />}
          title="UPI"
          subtitle="Google Pay • PhonePe • Paytm"
        />

        <PaymentMethod
          icon={<CreditCard size={24} color={Colors.primary} />}
          title="Credit / Debit Card"
          subtitle="Visa • MasterCard • RuPay"
        />

        <PaymentMethod
          icon={<Landmark size={24} color={Colors.primary} />}
          title="Net Banking"
          subtitle="All Major Banks"
        />

        <PaymentMethod
          icon={<Wallet size={24} color={Colors.primary} />}
          title="Wallet"
          subtitle="Amazon Pay • Mobikwik"
        />

        <View style={styles.secure}>
          <ShieldCheck
            size={22}
            color="#16A34A"
          />

          <AppText
            style={{
              marginLeft: 10,
            }}
          >
            Your payment is secured with
            256-bit encryption.
          </AppText>
        </View>

        <TouchableOpacity
          style={styles.payButton}
          onPress={() =>
            router.push("/(tenant)/payment/success")
          }
        >
          <AppText style={styles.payText}>
            Proceed to Pay ₹14,100
          </AppText>
        </TouchableOpacity>
      </ScrollView>
    </AppScreen>
  );
}

function PaymentMethod({
  icon,
  title,
  subtitle,
}: any) {
  return (
    <TouchableOpacity style={styles.method}>
      {icon}

      <View style={{ marginLeft: 16 }}>
        <AppText variant="title">
          {title}
        </AppText>

        <AppText>{subtitle}</AppText>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  billCard: {
    backgroundColor: "#DBEAFE",
    borderRadius: 18,
    padding: 24,
    marginTop: 24,
  },

  amount: {
    fontSize: 36,
    fontWeight: "700",
    color: Colors.primary,
    marginVertical: 12,
  },

  section: {
    marginTop: 30,
    marginBottom: 16,
  },

  method: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    elevation: 2,
  },

  secure: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#DCFCE7",
    borderRadius: 14,
    padding: 16,
    marginTop: 10,
  },

  payButton: {
    backgroundColor: Colors.primary,
    height: 56,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 30,
  },

  payText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 17,
  },
});