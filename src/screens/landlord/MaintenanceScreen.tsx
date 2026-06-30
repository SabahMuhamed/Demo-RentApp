import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import {
  Wrench,
  CircleCheckBig,
  Clock3,
} from "lucide-react-native";

import AppScreen from "@/components/common/AppScreen";
import AppText from "@/components/common/AppText";
import { Colors } from "@/theme";

const complaints = [
  {
    id: "1",
    tenant: "Alex Johnson",
    room: "A101",
    title: "Water Leakage",
    priority: "High",
    status: "Open",
  },
  {
    id: "2",
    tenant: "Emma Wilson",
    room: "A102",
    title: "Electricity Issue",
    priority: "Medium",
    status: "In Progress",
  },
  {
    id: "3",
    tenant: "Michael Lee",
    room: "A103",
    title: "Door Lock Repair",
    priority: "Low",
    status: "Completed",
  },
];

export default function MaintenanceScreen() {
  const [selected, setSelected] = useState<
    "Open" | "Completed"
  >("Open");

  const data = complaints.filter((item) =>
    selected === "Open"
      ? item.status !== "Completed"
      : item.status === "Completed"
  );

  return (
    <AppScreen>
      <AppText variant="hero">
        Maintenance
      </AppText>

      <View style={styles.tabs}>
        <TouchableOpacity
          style={[
            styles.tab,
            selected === "Open" &&
              styles.activeTab,
          ]}
          onPress={() => setSelected("Open")}
        >
          <AppText
            style={
              selected === "Open"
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
            selected === "Completed" &&
              styles.activeTab,
          ]}
          onPress={() =>
            setSelected("Completed")
          }
        >
          <AppText
            style={
              selected === "Completed"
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
        {data.map((item) => (
          <View
            key={item.id}
            style={styles.card}
          >
            <View style={styles.header}>
              <View style={styles.icon}>
                <Wrench
                  color={Colors.primary}
                  size={24}
                />
              </View>

              <View style={{ flex: 1 }}>
                <AppText variant="title">
                  {item.title}
                </AppText>

                <AppText>
                  {item.tenant}
                </AppText>

                <AppText>
                  Room {item.room}
                </AppText>
              </View>
            </View>

            <View style={styles.footer}>
              <View
                style={[
                  styles.badge,
                  {
                    backgroundColor:
                      item.priority === "High"
                        ? "#FEE2E2"
                        : item.priority ===
                          "Medium"
                        ? "#FEF3C7"
                        : "#DCFCE7",
                  },
                ]}
              >
                <AppText
                  style={{
                    color:
                      item.priority === "High"
                        ? "#DC2626"
                        : item.priority ===
                          "Medium"
                        ? "#B45309"
                        : "#15803D",
                  }}
                >
                  {item.priority}
                </AppText>
              </View>

              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                }}
              >
                {item.status ===
                "Completed" ? (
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
                  style={{
                    marginLeft: 6,
                  }}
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
  tabs: {
    flexDirection: "row",
    backgroundColor: "#E2E8F0",
    borderRadius: 14,
    padding: 4,
    marginTop: 24,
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

  header: {
    flexDirection: "row",
  },

  icon: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: "#DBEAFE",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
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
});