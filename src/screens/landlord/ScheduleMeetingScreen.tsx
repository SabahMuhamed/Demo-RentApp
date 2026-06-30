import { router } from "expo-router";
import { useState } from "react";
import { Alert, ScrollView, StyleSheet, TextInput, View } from "react-native";

import AppScreen from "@/components/common/AppScreen";
import AppText from "@/components/common/AppText";
import PrimaryButton from "@/components/common/PrimaryButton";
import { Colors } from "@/theme";

export default function ScheduleMeetingScreen() {
  const [tenant, setTenant] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [location, setLocation] = useState("");
  const [purpose, setPurpose] = useState("");
  const [notes, setNotes] = useState("");

  function scheduleMeeting() {
    Alert.alert(
      "Meeting Scheduled",
      "Meeting has been scheduled successfully (Demo)."
    );

    router.back();
  }

  return (
    <AppScreen>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        <AppText variant="hero">
          Schedule Meeting
        </AppText>

        <View style={{ height: 24 }} />

        <Input
          label="Tenant Name"
          value={tenant}
          onChangeText={setTenant}
        />

        <Input
          label="Meeting Date"
          value={date}
          onChangeText={setDate}
          placeholder="15 Jul 2026"
        />

        <Input
          label="Meeting Time"
          value={time}
          onChangeText={setTime}
          placeholder="11:00 AM"
        />

        <Input
          label="Location"
          value={location}
          onChangeText={setLocation}
          placeholder="Office / Property"
        />

        <Input
          label="Purpose"
          value={purpose}
          onChangeText={setPurpose}
          placeholder="Rent Discussion"
        />

        <View style={{ marginBottom: 20 }}>
          <AppText style={styles.label}>
            Notes
          </AppText>

          <TextInput
            style={styles.notes}
            multiline
            numberOfLines={5}
            value={notes}
            onChangeText={setNotes}
            placeholder="Additional Notes..."
            placeholderTextColor="#94A3B8"
          />
        </View>

        <PrimaryButton
          title="Schedule Meeting"
          onPress={scheduleMeeting}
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

  notes: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    height: 120,
    textAlignVertical: "top",
    elevation: 2,
  },
});