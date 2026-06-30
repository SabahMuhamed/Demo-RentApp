import { router } from "expo-router";
import { ArrowLeft } from "lucide-react-native";
import { Pressable, StyleSheet, View } from "react-native";

import { Colors, Spacing } from "@/theme";
import AppText from "./AppText";

type Props = {
  title: string;
  subtitle?: string;
  showBack?: boolean;
};

export default function AppHeader({
  title,
  subtitle,
  showBack = true,
}: Props) {
  return (
    <View style={styles.container}>
      {showBack && (
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft size={22} color={Colors.text} />
        </Pressable>
      )}

      <AppText variant="hero">{title}</AppText>

      {subtitle ? (
        <AppText style={styles.subtitle}>{subtitle}</AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.xl,
  },

  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },

  subtitle: {
    marginTop: 8,
    lineHeight: 24,
  },
});