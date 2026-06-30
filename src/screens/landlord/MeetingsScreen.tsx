import { router } from "expo-router";
import {
    CalendarDays,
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
    tenant: "Alex Johnson",
    room: "A101",
    date: "15 July 2026",
    time: "11:00 AM",
    status: "Upcoming",
    location: "Office",
  },
  {
    id: "2",
    tenant: "Emma Wilson",
    room: "A102",
    date: "17 July 2026",
    time: "04:00 PM",
    status: "Upcoming",
    location: "Property",
  },
  {
    id: "3",
    tenant: "Michael Lee",
    room: "A103",
    date: "10 July 2026",
    time: "02:00 PM",
    status: "Completed",
    location: "Office",
  },
];

export default function MeetingsScreen() {
  const [tab, setTab] = useState<
    "Upcoming" | "Completed"
  >("Upcoming");

  const data = meetings.filter(
    (item) => item.status === tab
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
            router.push(
              "/(landlord)/meeting/schedule"
            )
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
          onPress={() =>
            setTab("Upcoming")
          }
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
                  size={26}
                  color={Colors.primary}
                />
              </View>

              <View style={{ flex: 1 }}>
                <AppText variant="title">
                  {meeting.tenant}
                </AppText>

                <AppText>
                  Room {meeting.room}
                </AppText>
              </View>
            </View>

            <View style={styles.info}>
              <Clock3
                size={18}
                color={Colors.primary}
              />

              <AppText
                style={styles.infoText}
              >
                {meeting.date} •{" "}
                {meeting.time}
              </AppText>
            </View>

            <View style={styles.info}>
              <MapPin
                size={18}
                color={Colors.primary}
              />

              <AppText
                style={styles.infoText}
              >
                {meeting.location}
              </AppText>
            </View>

            <View style={styles.footer}>
              <View
                style={[
                  styles.badge,
                  {
                    backgroundColor:
                      meeting.status ===
                      "Upcoming"
                        ? "#DBEAFE"
                        : "#DCFCE7",
                  },
                ]}
              >
                <AppText
                  style={{
                    color:
                      meeting.status ===
                      "Upcoming"
                        ? Colors.primary
                        : "#15803D",
                    fontWeight: "700",
                  }}
                >
                  {meeting.status}
                </AppText>
              </View>

              {meeting.status ===
                "Upcoming" && (
                <TouchableOpacity
                  style={
                    styles.button
                  }
                >
                  <AppText
                    style={
                      styles.buttonText
                    }
                  >
                    Reschedule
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
    paddingVertical: 12,
    alignItems: "center",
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
    marginBottom: 18,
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
    marginBottom: 12,
  },

  infoText: {
    marginLeft: 10,
    color: Colors.text,
  },

  footer: {
    marginTop: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  badge: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },

  button: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "700",
  },
});