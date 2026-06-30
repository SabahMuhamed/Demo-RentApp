import { router } from "expo-router";
import { ChevronRight, Plus, Search } from "lucide-react-native";
import { ScrollView, StyleSheet, TextInput, TouchableOpacity, View } from "react-native";

import AppScreen from "@/components/common/AppScreen";
import AppText from "@/components/common/AppText";
import { Colors } from "@/theme";

const tenants = [
  {
    id: "TN001",
    name: "Alex Johnson",
    room: "A101",
    phone: "+91 9876543210",
    rent: "₹12,000",
    status: "Paid",
  },
  {
    id: "TN002",
    name: "Emma Wilson",
    room: "A102",
    phone: "+91 9876543201",
    rent: "₹10,000",
    status: "Due",
  },
  {
    id: "TN003",
    name: "Michael Lee",
    room: "A103",
    phone: "+91 9988776655",
    rent: "₹9,500",
    status: "Paid",
  },
  {
    id: "TN004",
    name: "Sophia Brown",
    room: "B201",
    phone: "+91 9090909090",
    rent: "₹11,000",
    status: "Due",
  },
];

export default function TenantsScreen() {
  return (
    <AppScreen>
      <View style={styles.header}>
        <AppText variant="hero">Tenants</AppText>

        <TouchableOpacity
          style={styles.addButton}
          onPress={() => router.push("/(landlord)/tenant/add")}
        >
          <Plus size={22} color="#fff" />
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <Search size={20} color="#64748B" />

        <TextInput
          placeholder="Search tenant..."
          placeholderTextColor="#94A3B8"
          style={styles.searchInput}
        />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {tenants.map((tenant) => (
          <TouchableOpacity
            key={tenant.id}
            style={styles.card}
            onPress={() =>
              router.push({
                pathname: "/(landlord)/tenant/[id]",
                params: { id: tenant.id },
              })
            }
          >
            <View style={styles.avatar}>
              <AppText style={styles.avatarText}>
                {tenant.name.charAt(0)}
              </AppText>
            </View>

            <View style={{ flex: 1 }}>
              <AppText variant="title">{tenant.name}</AppText>

              <AppText>
                Room {tenant.room}
              </AppText>

              <AppText>
                {tenant.phone}
              </AppText>

              <AppText>
                Rent {tenant.rent}
              </AppText>
            </View>

            <View style={{ alignItems: "flex-end" }}>
              <View
                style={[
                  styles.status,
                  {
                    backgroundColor:
                      tenant.status === "Paid"
                        ? "#DCFCE7"
                        : "#FEE2E2",
                  },
                ]}
              >
                <AppText
                  style={{
                    color:
                      tenant.status === "Paid"
                        ? "#15803D"
                        : "#DC2626",
                    fontWeight: "600",
                  }}
                >
                  {tenant.status}
                </AppText>
              </View>

              <ChevronRight
                size={22}
                color="#94A3B8"
                style={{ marginTop: 16 }}
              />
            </View>
          </TouchableOpacity>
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
    marginBottom: 24,
  },

  addButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 14,
    paddingHorizontal: 14,
    marginBottom: 20,
    elevation: 2,
  },

  searchInput: {
    flex: 1,
    height: 50,
    marginLeft: 10,
    fontSize: 16,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    elevation: 2,
  },

  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#DBEAFE",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },

  avatarText: {
    fontSize: 22,
    fontWeight: "700",
    color: Colors.primary,
  },

  status: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
});