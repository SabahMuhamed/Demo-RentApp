import { router } from "expo-router";
import {
    CalendarDays,
    CircleCheckBig,
    Clock3,
    MapPin,
    Plus,
} from "lucide-react-native";
import { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View,
} from "react-native";

import AppScreen from "@/components/common/AppScreen";
import AppText from "@/components/common/AppText";
import { Colors } from "@/theme";

const meetings = [
  {
    id: "1",
    date: "10 Jul 2026",
    time: "11:00 AM",
    location: "Owner Office",
    purpose: "Rent Discussion",
    status: "Upcoming",
  },
  {
    id: "2",
    date: "18 Jul 2026",
    time: "03:00 PM",
    location: "Apartment",
    purpose: "Maintenance Review",
    status: "Requested",
  },
  {
    id: "3",
    date: "25 Jun 2026",
    time: "10:00 AM",
    location: "Apartment",
    purpose: "General Inspection",
    status: "Completed",
  },
];

export default function MeetingsScreen() {
  const [tab, setTab] = useState<
    "Upcoming" | "Completed"
  >("Upcoming");

  const data = meetings.filter((item) =>
    tab === "Upcoming"
      ? item.status !== "Completed"
      : item.status === "Completed"
  );

  return (
    <AppScreen>
      <View style={styles.header}>
        <AppText variant="hero">
          Meetings
        </AppText>

        <TouchableOpacity
          style={styles.addButton}
          onPress={() =>
            router.push("/(tenant)/meeting/request")
          }
        >
          <Plus size={22} color="#fff" />
        </TouchableOpacity>
      </View>

      <View style={styles.tabs}>
        <TouchableOpacity
          style={[
            styles.tab,
            tab === "Upcoming" &&
              styles.activeTab,
          ]}
          onPress={() => setTab("Upcoming")}
        >
          <AppText
            style={
              tab === "Upcoming"
                ? styles.activeText
                : styles.tabText
            }
          >
            Upcoming
          </AppText>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tab,
            tab === "Completed" &&
              styles.activeTab,
          ]}
          onPress={() =>
            setTab("Completed")
          }
        >
          <AppText
            style={
              tab === "Completed"
                ? styles.activeText
                : styles.tabText
            }
          >
            Completed
          </AppText>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
      >
        {data.map((meeting) => (
          <View
            key={meeting.id}
            style={styles.card}
          >
            <View style={styles.top}>
              <View style={styles.icon}>
                <CalendarDays
                  size={24}
                  color={Colors.primary}
                />
              </View>

              <View style={{ flex: 1 }}>
                <AppText variant="title">
                  {meeting.purpose}
                </AppText>

                <View style={styles.info}>
                  <Clock3
                    size={16}
                    color={Colors.primary}
                  />
                  <AppText style={styles.infoText}>
                    {meeting.date} •{" "}
                    {meeting.time}
                  </AppText>
                </View>

                <View style={styles.info}>
                  <MapPin
                    size={16}
                    color={Colors.primary}
                  />
                  <AppText style={styles.infoText}>
                    {meeting.location}
                  </AppText>
                </View>
              </View>
            </View>

            <View style={styles.footer}>
              <View
                style={[
                  styles.badge,
                  {
                    backgroundColor:
                      meeting.status ===
                      "Completed"
                        ? "#DCFCE7"
                        : "#DBEAFE",
                  },
                ]}
              >
                <AppText
                  style={{
                    color:
                      meeting.status ===
                      "Completed"
                        ? "#15803D"
                        : Colors.primary,
                    fontWeight: "700",
                  }}
                >
                  {meeting.status}
                </AppText>
              </View>

              {meeting.status ===
              "Completed" ? (
                <CircleCheckBig
                  size={20}
                  color="#16A34A"
                />
              ) : (
                <TouchableOpacity
                  style={styles.cancelButton}
                >
                  <AppText
                    style={styles.cancelText}
                  >
                    Cancel
                  </AppText>
                </TouchableOpacity>
              )}
            </View>
          </View>
        ))}
      </ScrollView>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  addButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  tabs: {
    flexDirection: "row",
    backgroundColor: "#E2E8F0",
    borderRadius: 14,
    padding: 4,
    marginBottom: 20,
  },

  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 12,
    borderRadius: 10,
  },

  activeTab: {
    backgroundColor: "#fff",
  },

  activeText: {
    color: Colors.primary,
    fontWeight: "700",
  },

  tabText: {
    color: "#64748B",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 18,
    marginBottom: 18,
    elevation: 2,
  },

  top: {
    flexDirection: "row",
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

  info: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },

  infoText: {
    marginLeft: 8,
  },

  footer: {
    marginTop: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  badge: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },

  cancelButton: {
    backgroundColor: "#FEE2E2",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 10,
  },

  cancelText: {
    color: "#DC2626",
    fontWeight: "700",
  },
});