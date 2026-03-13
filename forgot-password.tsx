import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useTheme } from "../context/ThemeContext"; // 👈 ADD

export default function ForgotPassword() {
  const { theme } = useTheme(); // 👈 ADD
  const isDark = theme === "dark";

  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const colors = {
    background: isDark ? "#0f172a" : "#eef2ff",
    card: isDark ? "#1e293b" : "#ffffff",
    text: isDark ? "#ffffff" : "#111827",
    inputBg: isDark ? "#0f172a" : "#f4f6ff",
    border: isDark ? "#334155" : "#e5e7eb",
    subText: isDark ? "#94a3b8" : "#6b7280",
    primary: "#4f7cff",
  };

  const handleSend = () => {
    setError("");

    if (!value.trim()) {
      Alert.alert(
        "Required Field",
        "Please enter your registered email or mobile number."
      );
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isEmail = value.includes("@");

    if (isEmail) {
      if (!emailRegex.test(value)) {
        setError("Please enter a valid email address.");
        return;
      }
    } else {
      const phoneRegex = /^[0-9]{10}$/;
      if (!phoneRegex.test(value)) {
        setError("Mobile number must be exactly 10 digits.");
        return;
      }
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);

      Alert.alert(
        "Success",
        "A verification code has been sent.",
        [
          {
            text: "OK",
            onPress: () => router.push("/auth/otp?type=forgot"),
          },
        ]
      );
    }, 1200);
  };

  return (
    <LinearGradient
      colors={isDark ? ["#0f172a", "#0f172a"] : ["#eef2ff", "#f7f9ff"]}
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <View style={[styles.card, { backgroundColor: colors.card }]}>
        <Text style={[styles.title, { color: colors.text }]}>
          Forget Password
        </Text>

        <Text style={[styles.sub, { color: colors.subText }]}>
          Enter your registered email or mobile number to reset your password.
        </Text>

        {/* INPUT */}
        <View
          style={[
            styles.inputBox,
            { backgroundColor: colors.inputBg, borderColor: colors.border },
          ]}
        >
          <Ionicons
            name="mail-outline"
            size={20}
            color={isDark ? "#94a3b8" : "#7b8bb2"}
          />
          <TextInput
            placeholder="Email or mobile number"
            placeholderTextColor={isDark ? "#94a3b8" : "#7b8bb2"}
            value={value}
            onChangeText={(text) => {
              setValue(text);
              setError("");
            }}
            style={[styles.input, { color: colors.text }]}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        {/* ERROR */}
        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        {/* BUTTON */}
        <TouchableOpacity
          style={[styles.button, { backgroundColor: colors.primary }]}
          onPress={handleSend}
          disabled={loading}
          activeOpacity={0.8}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.btnText}>Send</Text>
          )}
        </TouchableOpacity>

        {/* LOGIN */}
        <Text style={[styles.footer, { color: colors.subText }]}>
          Remember your password?{" "}
          <Text
            style={[styles.link, { color: colors.primary }]}
            onPress={() => router.replace("/auth/login")}
          >
            Log in
          </Text>
        </Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: "88%",
    borderRadius: 20,
    padding: 22,
    elevation: 6,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
  },
  sub: {
    textAlign: "center",
    marginVertical: 12,
    fontSize: 13,
  },
  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 52,
    marginTop: 10,
    borderWidth: 1,
  },
  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
  },
  button: {
    height: 52,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 18,
  },
  btnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  footer: {
    textAlign: "center",
    marginTop: 18,
    fontSize: 13,
  },
  link: {
    fontWeight: "600",
  },
  errorText: {
    color: "red",
    fontSize: 13,
    marginTop: 6,
    marginLeft: 4,
  },
});