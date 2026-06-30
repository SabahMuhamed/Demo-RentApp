import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { router } from "expo-router";
import {
  CircleCheckBig,
  Clock3,
  Plus,
  TriangleAlert,
} from "lucide-react-native";

import AppScreen from "@/components/common/AppScreen";
import AppText from "@/components/common/AppText";
import { Colors } from "@/theme";

const complaints = [
  {
    id: "1",
    title: "Water Leakage",
    category: "Plumbing",
    status: "In Progress",
    date: "03 Jul 2026",
  },
  {
    id: "2",
    title: "Electricity Issue",
    category: "Electrical",
    status: "Open",
    date: "01 Jul 2026",
  },
  {
    id: "3",
    title: "Door Lock Repair",
    category: "Maintenance",
    status: "Resolved",
    date: "28 Jun 2026",
  },
];

export default function ComplaintsScreen() {
  const [tab, setTab] = useState<"Open" | "Resolved">(
    "Open"
  );

  const data = complaints.filter((item) =>
    tab === "Open"
      ? item.status !== "Resolved"
      : item.status === "Resolved"
  );

  return (
    <AppScreen>
      <View style={styles.header}>
        <AppText variant="hero">
          Complaints
        </AppText>

        <TouchableOpacity
          style={styles.addButton}
          onPress={() =>
            router.push("/(tenant)/complaint/create")
          }
        >
          <Plus size={22} color="#fff" />
        </TouchableOpacity>
      </View>

      <View style={styles.tabs}>
        <TouchableOpacity
          style={[
            styles.tab,
            tab === "Open" && styles.activeTab,
          ]}
          onPress={() => setTab("Open")}
        >
          <AppText
            style={
              tab === "Open"
                ? styles.activeText
                : styles.tabText
            }
          >
            Open
          </AppText>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tab,
            tab === "Resolved" &&
              styles.activeTab,
          ]}
          onPress={() => setTab("Resolved")}
        >
          <AppText
            style={
              tab === "Resolved"
                ? styles.activeText
                : styles.tabText
            }
          >
            Resolved
          </AppText>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {data.map((item) => (
          <View
            key={item.id}
            style={styles.card}
          >
            <View style={styles.top}>
              <View style={styles.icon}>
                <TriangleAlert
                  size={24}
                  color={Colors.primary}
                />
              </View>

              <View style={{ flex: 1 }}>
                <AppText variant="title">
                  {item.title}
                </AppText>

                <AppText>
                  {item.category}
                </AppText>

                <AppText>{item.date}</AppText>
              </View>
            </View>

            <View style={styles.bottom}>
              <View
                style={[
                  styles.badge,
                  {
                    backgroundColor:
                      item.status === "Resolved"
                        ? "#DCFCE7"
                        : "#DBEAFE",
                  },
                ]}
              >
                <AppText
                  style={{
                    color:
                      item.status === "Resolved"
                        ? "#15803D"
                        : Colors.primary,
                    fontWeight: "700",
                  }}
                >
                  {item.status}
                </AppText>
              </View>

              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                }}
              >
                {item.status === "Resolved" ? (
                  <CircleCheckBig
                    size={18}
                    color="#16A34A"
                  />
                ) : (
                  <Clock3
                    size={18}
                    color="#F59E0B"
                  />
                )}

                <AppText
                  style={{ marginLeft: 6 }}
                >
                  {item.status}
                </AppText>
              </View>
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

  bottom: {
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
});