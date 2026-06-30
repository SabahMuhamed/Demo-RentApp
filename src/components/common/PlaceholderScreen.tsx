import { StyleSheet, View } from "react-native";
import AppScreen from "./AppScreen";
import AppText from "./AppText";

type Props = {
  title: string;
};

export default function PlaceholderScreen({ title }: Props) {
  return (
    <AppScreen>
      <View style={styles.container}>
        <AppText variant="hero">{title}</AppText>

        <AppText style={styles.subtitle}>
          This screen will be implemented in the next phase.
        </AppText>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  subtitle: {
    marginTop: 12,
    textAlign: "center",
  },
});