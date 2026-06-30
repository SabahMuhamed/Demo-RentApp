import { Alert, View } from "react-native";

import AppHeader from "@/components/common/AppHeader";
import AppInput from "@/components/common/AppInput";
import AppScreen from "@/components/common/AppScreen";
import PrimaryButton from "@/components/common/PrimaryButton";

export default function ForgotPasswordScreen() {
  return (
    <AppScreen>
      <AppHeader
        title="Forgot Password"
        subtitle="We'll send you a password reset link."
      />

      <AppInput
        label="Email Address"
        placeholder="Enter your email"
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <View style={{ flex: 1 }} />

      <PrimaryButton
        title="Send Reset Link"
        onPress={() =>
          Alert.alert(
            "Demo",
            "Password reset email sent successfully."
          )
        }
      />
    </AppScreen>
  );
}