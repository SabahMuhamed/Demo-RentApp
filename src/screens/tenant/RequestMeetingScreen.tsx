import { router } from "expo-router";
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

const purposes = [
  "Rent Discussion",
  "Maintenance",
  "Lease Renewal",
  "Property Inspection",
  "General Discussion",
];

export default function RequestMeetingScreen() {
  const [purpose, setPurpose] = useState(purposes[0]);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [notes, setNotes] = useState("");

  function submitRequest() {
    Alert.alert(
      "Meeting Requested",
      "Your meeting request has been sent successfully."
    );

    router.back();
  }

  return (
    <AppScreen>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        <AppText variant="hero">
          Request Meeting
        </AppText>

        <View style={{ height: 24 }} />

        <AppText style={styles.label}>
          Purpose
        </AppText>

        <View style={styles.chipContainer}>
          {purposes.map((item) => (
            <TouchableOpacity
              key={item}
              style={[
                styles.chip,
                purpose === item && styles.selectedChip,
              ]}
              onPress={() => setPurpose(item)}
            >
              <AppText
                style={{
                  color:
                    purpose === item
                      ? "#fff"
                      : Colors.text,
                  fontWeight: "600",
                }}
              >
                {item}
              </AppText>
            </TouchableOpacity>
          ))}
        </View>

        <AppText style={styles.label}>
          Preferred Date
        </AppText>

        <TextInput
          style={styles.input}
          placeholder="15 Jul 2026"
          placeholderTextColor="#94A3B8"
          value={date}
          onChangeText={setDate}
        />

        <AppText style={styles.label}>
          Preferred Time
        </AppText>

        <TextInput
          style={styles.input}
          placeholder="11:00 AM"
          placeholderTextColor="#94A3B8"
          value={time}
          onChangeText={setTime}
        />

        <AppText style={styles.label}>
          Additional Notes
        </AppText>

        <TextInput
          style={styles.notes}
          multiline
          numberOfLines={5}
          placeholder="Write your message..."
          placeholderTextColor="#94A3B8"
          value={notes}
          onChangeText={setNotes}
        />

        <PrimaryButton
          title="Request Meeting"
          onPress={submitRequest}
        />
      </ScrollView>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  label: {
    marginBottom: 10,
    marginTop: 18,
    color: Colors.text,
    fontWeight: "600",
  },

  chipContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 10,
  },

  chip: {
    backgroundColor: "#fff",
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 24,
    marginRight: 10,
    marginBottom: 10,
    elevation: 2,
  },

  selectedChip: {
    backgroundColor: Colors.primary,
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
    height: 140,
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    textAlignVertical: "top",
    marginBottom: 30,
    elevation: 2,
  },
});