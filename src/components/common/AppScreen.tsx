import { ReactNode } from "react";
import {
    SafeAreaView,
    StyleSheet,
    View,
} from "react-native";

import { Colors, Spacing } from "@/theme";

type Props = {
  children: ReactNode;
};

export default function AppScreen({
  children,
}: Props) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {children}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  container: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
  },
});