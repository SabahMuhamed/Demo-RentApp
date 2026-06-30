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

const categories = [
  "Plumbing",
  "Electrical",
  "Cleaning",
  "Furniture",
  "Internet",
  "Security",
  "Other",
];

export default function RaiseComplaintScreen() {
  const [selectedCategory, setSelectedCategory] =
    useState("Plumbing");

  const [title, setTitle] = useState("");
  const [description, setDescription] =
    useState("");

  function submitComplaint() {
    Alert.alert(
      "Complaint Submitted",
      "Your complaint has been submitted successfully."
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
          Raise Complaint
        </AppText>

        <View style={{ height: 24 }} />

        <AppText style={styles.label}>
          Category
        </AppText>

        <View style={styles.categoryContainer}>
          {categories.map((item) => (
            <TouchableOpacity
              key={item}
              style={[
                styles.category,
                selectedCategory === item &&
                  styles.selectedCategory,
              ]}
              onPress={() =>
                setSelectedCategory(item)
              }
            >
              <AppText
                style={{
                  color:
                    selectedCategory === item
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
          Complaint Title
        </AppText>

        <TextInput
          style={styles.input}
          placeholder="Enter complaint title"
          placeholderTextColor="#94A3B8"
          value={title}
          onChangeText={setTitle}
        />

        <AppText style={styles.label}>
          Description
        </AppText>

        <TextInput
          multiline
          numberOfLines={6}
          style={styles.textArea}
          placeholder="Describe your issue..."
          placeholderTextColor="#94A3B8"
          value={description}
          onChangeText={setDescription}
        />

        <TouchableOpacity style={styles.upload}>
          <AppText
            style={{
              color: Colors.primary,
              fontWeight: "700",
            }}
          >
            + Upload Image (Demo)
          </AppText>
        </TouchableOpacity>

        <PrimaryButton
          title="Submit Complaint"
          onPress={submitComplaint}
        />
      </ScrollView>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  label: {
    color: Colors.text,
    fontWeight: "600",
    marginBottom: 10,
    marginTop: 18,
  },

  categoryContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 12,
  },

  category: {
    backgroundColor: "#fff",
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 24,
    marginRight: 10,
    marginBottom: 10,
    elevation: 2,
  },

  selectedCategory: {
    backgroundColor: Colors.primary,
  },

  input: {
    backgroundColor: "#fff",
    height: 54,
    borderRadius: 14,
    paddingHorizontal: 16,
    fontSize: 16,
    elevation: 2,
  },

  textArea: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    height: 150,
    textAlignVertical: "top",
    elevation: 2,
  },

  upload: {
    marginVertical: 24,
    height: 54,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },
});