import { CheckCircle2 } from "lucide-react-native";
import React from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import AppCard from "@/components/common/AppCard";
import { Colors, Radius } from "@/theme";

type Props = {
  title: string;
  description: string;
  icon: React.ReactNode;
  selected: boolean;
  onPress: () => void;
};

export default function RoleCard({
  title,
  description,
  icon,
  selected,
  onPress,
}: Props) {
  return (
    <Pressable onPress={onPress}>
      <AppCard
        style={[
          styles.card,
          selected && styles.selectedCard,
        ]}
      >
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            {icon}
          </View>

          {selected && (
            <CheckCircle2
              size={24}
              color={Colors.primary}
            />
          )}
        </View>

        <Text style={styles.title}>
          {title}
        </Text>

        <Text style={styles.description}>
          {description}
        </Text>
      </AppCard>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 18,
  },

  selectedCard: {
    borderColor: Colors.primary,
    borderWidth: 2,
    backgroundColor: "#EFF6FF",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: Radius.xl,
    backgroundColor: "#DBEAFE",
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    marginTop: 18,
    fontSize: 22,
    fontWeight: "700",
    color: Colors.text,
  },

  description: {
    marginTop: 10,
    color: Colors.textSecondary,
    fontSize: 15,
    lineHeight: 22,
  },
});