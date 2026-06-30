import { router } from "expo-router";
import { Copy, MessageCircle } from "lucide-react-native";
import { useState } from "react";
import {
    Alert,
    ScrollView,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

import AppScreen from "@/components/common/AppScreen";
import AppText from "@/components/common/AppText";
import PrimaryButton from "@/components/common/PrimaryButton";
import { Colors } from "@/theme";

export default function AddTenantScreen() {
  const [tenantId, setTenantId] = useState("");

  const generateTenantId = () => {
    const id = `TN${Math.floor(1000 + Math.random() * 9000)}`;
    setTenantId(id);
  };

  const saveTenant = () => {
    Alert.alert(
      "Success",
      "Tenant added successfully (Demo)"
    );

    router.back();
  };

  return (
    <AppScreen>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        <AppText variant="hero">
          Add Tenant
        </AppText>

        <View style={styles.space} />

        <Input label="Full Name" />

        <Input
          label="Phone Number"
          keyboardType="phone-pad"
        />

        <Input
          label="Email Address"
          keyboardType="email-address"
        />

        <Input label="Room Number" />

        <Input
          label="Monthly Rent"
          keyboardType="numeric"
        />

        <Input
          label="Security Deposit"
          keyboardType="numeric"
        />

        <Input label="Lease Start Date" />

        <TouchableOpacity
          style={styles.generateButton}
          onPress={generateTenantId}
        >
          <AppText style={styles.generateText}>
            Generate Tenant ID
          </AppText>
        </TouchableOpacity>

        {tenantId !== "" && (
          <View style={styles.idCard}>
            <AppText variant="title">
              Tenant ID
            </AppText>

            <AppText style={styles.idText}>
              {tenantId}
            </AppText>

            <View style={styles.actions}>
              <TouchableOpacity style={styles.action}>
                <Copy
                  size={18}
                  color={Colors.primary}
                />

                <AppText style={styles.actionText}>
                  Copy
                </AppText>
              </TouchableOpacity>

              <TouchableOpacity style={styles.action}>
                <MessageCircle
                  size={18}
                  color={Colors.primary}
                />

                <AppText style={styles.actionText}>
                  Share
                </AppText>
              </TouchableOpacity>
            </View>
          </View>
        )}

        <View style={{ height: 30 }} />

        <PrimaryButton
          title="Save Tenant"
          onPress={saveTenant}
        />
      </ScrollView>
    </AppScreen>
  );
}

function Input({
  label,
  ...props
}: any) {
  return (
    <View style={styles.inputContainer}>
      <AppText style={styles.label}>
        {label}
      </AppText>

      <TextInput
        style={styles.input}
        placeholder={label}
        placeholderTextColor="#94A3B8"
        {...props}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 40,
  },

  space: {
    height: 24,
  },

  inputContainer: {
    marginBottom: 18,
  },

  label: {
    marginBottom: 8,
    color: Colors.text,
    fontWeight: "600",
  },

  input: {
    height: 54,
    backgroundColor: "#fff",
    borderRadius: 14,
    paddingHorizontal: 16,
    fontSize: 16,
    elevation: 2,
  },

  generateButton: {
    marginTop: 10,
    marginBottom: 20,
    backgroundColor: "#DBEAFE",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
  },

  generateText: {
    color: Colors.primary,
    fontWeight: "700",
  },

  idCard: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 20,
    elevation: 2,
  },

  idText: {
    marginTop: 10,
    fontSize: 28,
    fontWeight: "700",
    color: Colors.primary,
  },

  actions: {
    flexDirection: "row",
    marginTop: 20,
    justifyContent: "space-around",
  },

  action: {
    flexDirection: "row",
    alignItems: "center",
  },

  actionText: {
    marginLeft: 8,
    color: Colors.primary,
    fontWeight: "600",
  },
});