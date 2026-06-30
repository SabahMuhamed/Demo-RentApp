import {
    StyleSheet,
    Text,
    TextProps,
} from "react-native";

import { Colors } from "@/theme";

interface Props extends TextProps {
  variant?: "hero" | "title" | "body";
}

export default function AppText({
  variant = "body",
  style,
  ...props
}: Props) {
  return (
    <Text
      {...props}
      style={[
        styles.base,
        styles[variant],
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  base: {
    color: Colors.text,
  },

  hero: {
    fontSize: 34,
    fontWeight: "700",
  },

  title: {
    fontSize: 22,
    fontWeight: "600",
  },

  body: {
    fontSize: 16,
    color: Colors.textSecondary,
  },
});