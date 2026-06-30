import { router } from "expo-router";
import { useMemo, useState } from "react";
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

const tenants = [
  "Alex Johnson",
  "Emma Wilson",
  "Michael Lee",
  "Sophia Brown",
];

export default function CreateBillScreen() {
  const [tenant, setTenant] = useState(tenants[0]);

  const [rent, setRent] = useState("12000");
  const [electricity, setElectricity] = useState("1200");
  const [water, setWater] = useState("500");
  const [maintenance, setMaintenance] = useState("300");
  const [notes, setNotes] = useState("");

  const total = useMemo(() => {
    return (
      Number(rent || 0) +
      Number(electricity || 0) +
      Number(water || 0) +
      Number(maintenance || 0)
    );
  }, [rent, electricity, water, maintenance]);

  function generateBill() {
    Alert.alert(
      "Success",
      "Bill generated successfully (Demo)"
    );

    router.back();
  }

  return (
    <AppScreen>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 40,
        }}
      >
        <AppText variant="hero">
          Create Bill
        </AppText>

        <View style={{ height: 25 }} />

        <Label title="Tenant" />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginBottom: 20 }}
        >
          {tenants.map((item) => (
            <TouchableOpacity
              key={item}
              style={[
                styles.chip,
                tenant === item && styles.selectedChip,
              ]}
              onPress={() => setTenant(item)}
            >
              <AppText
                style={{
                  color:
                    tenant === item
                      ? "#fff"
                      : Colors.text,
                }}
              >
                {item}
              </AppText>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Input
          label="Monthly Rent"
          value={rent}
          onChangeText={setRent}
        />

        <Input
          label="Electricity Bill"
          value={electricity}
          onChangeText={setElectricity}
        />

        <Input
          label="Water Bill"
          value={water}
          onChangeText={setWater}
        />

        <Input
          label="Maintenance Charge"
          value={maintenance}
          onChangeText={setMaintenance}
        />

        <Label title="Notes" />

        <TextInput
          multiline
          numberOfLines={5}
          style={styles.notes}
          value={notes}
          onChangeText={setNotes}
          placeholder="Optional..."
        />

        <View style={styles.totalCard}>
          <AppText>Total Amount</AppText>

          <AppText variant="hero">
            ₹{total}
          </AppText>
        </View>

        <PrimaryButton
          title="Generate Bill"
          onPress={generateBill}
        />
      </ScrollView>
    </AppScreen>
  );
}

function Label({
  title,
}: {
  title: string;
}) {
  return (
    <AppText
      style={{
        marginBottom: 8,
        color: Colors.text,
        fontWeight: "600",
      }}
    >
      {title}
    </AppText>
  );
}

function Input({
  label,
  ...props
}: any) {
  return (
    <View style={{ marginBottom: 18 }}>
      <Label title={label} />

      <TextInput
        keyboardType="numeric"
        style={styles.input}
        placeholder={label}
        placeholderTextColor="#94A3B8"
        {...props}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    backgroundColor: "#fff",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 25,
    marginRight: 10,
    elevation: 2,
  },

  selectedChip: {
    backgroundColor: Colors.primary,
  },

  input: {
    backgroundColor: "#fff",
    borderRadius: 14,
    height: 54,
    paddingHorizontal: 16,
    fontSize: 16,
    elevation: 2,
  },

  notes: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    textAlignVertical: "top",
    height: 120,
    marginBottom: 24,
    elevation: 2,
  },

  totalCard: {
    backgroundColor: "#DBEAFE",
    borderRadius: 18,
    padding: 20,
    marginBottom: 30,
    alignItems: "center",
  },
});