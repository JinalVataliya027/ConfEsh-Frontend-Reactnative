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

export default function ResetPassword() {
  const { theme } = useTheme(); // 👈 ADD
  const isDark = theme === "dark";

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  // 🔥 ERROR STATE
  const [error, setError] = useState("");

  const colors = {
    background: isDark ? "#0f172a" : "#eef2ff",
    card: isDark ? "#1e293b" : "#ffffff",
    text: isDark ? "#ffffff" : "#111827",
    inputBg: isDark ? "#0f172a" : "#f3f6ff",
    border: isDark ? "#334155" : "#e5e7eb",
    primary: "#3B82F6",
    success: "#16A34A",
  };

  const onReset = () => {
    setError("");

    if (!password || !confirm) {
      Alert.alert("Error", "Please enter both passwords");
      return;
    }

    // 🔥 Minimum 6 character validation
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);

      setTimeout(() => {
        router.replace("/drawer/home");
      }, 1500);
    }, 1200);
  };

  return (
    <LinearGradient
      colors={isDark ? ["#0f172a", "#0f172a"] : ["#eef2ff", "#f7f9ff"]}
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <View style={[styles.card, { backgroundColor: colors.card }]}>
        <Text style={[styles.title, { color: colors.text }]}>
          Create New Password
        </Text>

        {/* New Password */}
        <View
          style={[
            styles.inputBox,
            { backgroundColor: colors.inputBg, borderColor: colors.border },
          ]}
        >
          <Ionicons
            name="lock-closed-outline"
            size={20}
            color={isDark ? "#94a3b8" : "#6B7280"}
          />
          <TextInput
            placeholder="New Password"
            placeholderTextColor={isDark ? "#94a3b8" : "#6B7280"}
            secureTextEntry={!show}
            style={[styles.input, { color: colors.text }]}
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              setError("");
            }}
          />
          <TouchableOpacity onPress={() => setShow(!show)}>
            <Ionicons
              name={show ? "eye-outline" : "eye-off-outline"}
              size={18}
              color={isDark ? "#94a3b8" : "#6B7280"}
            />
          </TouchableOpacity>
        </View>

        {/* Confirm Password */}
        <View
          style={[
            styles.inputBox,
            { backgroundColor: colors.inputBg, borderColor: colors.border },
          ]}
        >
          <Ionicons
            name="lock-closed-outline"
            size={20}
            color={isDark ? "#94a3b8" : "#6B7280"}
          />
          <TextInput
            placeholder="Confirm Password"
            placeholderTextColor={isDark ? "#94a3b8" : "#6B7280"}
            secureTextEntry
            style={[styles.input, { color: colors.text }]}
            value={confirm}
            onChangeText={(text) => {
              setConfirm(text);
              setError("");
            }}
          />
        </View>

        {/* 🔥 ERROR MESSAGE */}
        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        {/* Reset Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={onReset}
          disabled={loading}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={["#3B82F6", "#2563EB"]}
            style={styles.buttonInner}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.btnText}>Reset Password</Text>
            )}
          </LinearGradient>
        </TouchableOpacity>

        {/* Success */}
        {success && (
          <Text
            style={[
              styles.successText,
              { color: colors.success },
            ]}
          >
            Password updated successfully ✓
          </Text>
        )}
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
    borderRadius: 22,
    padding: 22,
    elevation: 6,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 18,
  },
  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 52,
    marginBottom: 14,
    borderWidth: 1,
  },
  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
  },
  button: {
    marginTop: 10,
    borderRadius: 14,
    overflow: "hidden",
  },
  buttonInner: {
    height: 52,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 14,
  },
  btnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  successText: {
    marginTop: 14,
    textAlign: "center",
    fontSize: 14,
    fontWeight: "600",
  },
  errorText: {
    color: "red",
    fontSize: 13,
    marginBottom: 8,
    marginLeft: 4,
  },
});