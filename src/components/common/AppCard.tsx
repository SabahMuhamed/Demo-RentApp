import { ReactNode } from "react";
import {
    StyleSheet,
    View,
    ViewStyle,
} from "react-native";

import { Colors, Radius } from "@/theme";

type Props = {
  children: ReactNode;
  style?: ViewStyle;
};

export default function AppCard({
  children,
  style,
}: Props) {
  return (
    <View style={[styles.card, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    padding: 20,

    borderWidth: 1,
    borderColor: Colors.border,

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: {
      width: 0,
      height: 6,
    },

    elevation: 4,
  },
});