import { AntDesign, Ionicons } from "@expo/vector-icons";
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

export default function Login() {
  const { theme } = useTheme(); // 👈 ADD
  const isDark = theme === "dark"; // 👈 ADD

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [loadingLogin, setLoadingLogin] = useState(false);
  const [loadingSignup, setLoadingSignup] = useState(false);

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const colors = {
    background: isDark ? "#0f172a" : "#EEF3FF",
    card: isDark ? "#1e293b" : "#FFFFFF",
    text: isDark ? "#ffffff" : "#000000",
    inputBg: isDark ? "#0f172a" : "#F4F6FB",
    border: isDark ? "#334155" : "#E5E7EB",
    error: "red",
    primary: "#3F6DEB",
  };

  const handleLogin = () => {
    setEmailError("");
    setPasswordError("");

    if (!email.trim() || !password.trim()) {
      Alert.alert("Error", "Both email and password are required");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setEmailError("Please enter a valid email address");
      return;
    }

    if (password.length < 6) {
      setPasswordError("Password must be at least 6 characters");
      return;
    }

    setLoadingLogin(true);

    setTimeout(() => {
      setLoadingLogin(false);
      router.replace("/drawer/home");
    }, 1500);
  };

  const handleSignup = () => {
    setLoadingSignup(true);

    setTimeout(() => {
      setLoadingSignup(false);
      router.push("/auth/signup");
    }, 1000);
  };

  return (
    <LinearGradient
      colors={
        isDark ? ["#0f172a", "#0f172a"] : ["#EEF3FF", "#FFFFFF"]
      }
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <View style={[styles.card, { backgroundColor: colors.card }]}>
        <Text style={[styles.title, { color: colors.text }]}>
          Welcome to
        </Text>

        <Text style={[styles.brand, { color: colors.text }]}>
          ConfEsh
        </Text>

        {/* Email */}
        <View
          style={[
            styles.inputBox,
            { backgroundColor: colors.inputBg, borderColor: colors.border },
          ]}
        >
          <Ionicons
            name="mail-outline"
            size={20}
            color={isDark ? "#94a3b8" : "#7A869A"}
          />
          <TextInput
            placeholder="Email address"
            placeholderTextColor={isDark ? "#94a3b8" : "#7A869A"}
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              setEmailError("");
            }}
            style={[styles.input, { color: colors.text }]}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        {emailError ? (
          <Text style={styles.errorText}>{emailError}</Text>
        ) : null}

        {/* Password */}
        <View
          style={[
            styles.inputBox,
            { backgroundColor: colors.inputBg, borderColor: colors.border },
          ]}
        >
          <Ionicons
            name="lock-closed-outline"
            size={20}
            color={isDark ? "#94a3b8" : "#7A869A"}
          />
          <TextInput
            placeholder="Password"
            placeholderTextColor={isDark ? "#94a3b8" : "#7A869A"}
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              setPasswordError("");
            }}
            secureTextEntry={!showPassword}
            style={[styles.input, { color: colors.text }]}
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Ionicons
              name={showPassword ? "eye-outline" : "eye-off-outline"}
              size={20}
              color={isDark ? "#94a3b8" : "#7A869A"}
            />
          </TouchableOpacity>
        </View>

        {passwordError ? (
          <Text style={styles.errorText}>{passwordError}</Text>
        ) : null}

        {/* Login Button */}
        <TouchableOpacity
          style={[styles.loginBtn, { backgroundColor: colors.primary }]}
          onPress={handleLogin}
          disabled={loadingLogin}
        >
          {loadingLogin ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.loginText}>Log in</Text>
          )}
        </TouchableOpacity>

        {/* Forgot */}
        <TouchableOpacity
          onPress={() => router.push("/auth/forgot-password")}
        >
          <Text
            style={[
              styles.forgot,
              { color: isDark ? "#94a3b8" : "#6B7280" },
            ]}
          >
            Forgot Password?
          </Text>
        </TouchableOpacity>

        {/* OR */}
        <View style={styles.orRow}>
          <View style={[styles.line, { backgroundColor: colors.border }]} />
          <Text style={{ color: isDark ? "#94a3b8" : "#9CA3AF" }}>
            OR
          </Text>
          <View style={[styles.line, { backgroundColor: colors.border }]} />
        </View>

        {/* Signup */}
        <TouchableOpacity
          style={[
            styles.signupBtn,
            { borderColor: colors.primary },
          ]}
          onPress={handleSignup}
          disabled={loadingSignup}
        >
          {loadingSignup ? (
            <ActivityIndicator color="#3F6DEB" />
          ) : (
            <Text style={styles.signupText}>Sign Up</Text>
          )}
        </TouchableOpacity>

        {/* Google */}
        <TouchableOpacity
          style={[
            styles.googleBtn,
            { backgroundColor: colors.inputBg },
          ]}
        >
          <AntDesign name="google" size={22} color="#4285F4" />
          <Text
            style={[
              styles.googleText,
              { color: colors.text },
            ]}
          >
            Sign in with Google
          </Text>
        </TouchableOpacity>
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
    width: "90%",
    borderRadius: 20,
    padding: 24,
    elevation: 6,
  },
  title: {
    textAlign: "center",
    fontSize: 16,
  },
  brand: {
    textAlign: "center",
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 20,
  },
  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 8,
    height: 50,
    borderWidth: 1,
  },
  input: {
    flex: 1,
    marginLeft: 10,
  },
  loginBtn: {
    padding: 14,
    borderRadius: 12,
    marginTop: 10,
    alignItems: "center",
  },
  loginText: {
    color: "#FFF",
    fontWeight: "600",
    fontSize: 16,
  },
  forgot: {
    textAlign: "center",
    marginTop: 12,
  },
  orRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 16,
  },
  line: {
    flex: 1,
    height: 1,
  },
  signupBtn: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
  },
  signupText: {
    color: "#3F6DEB",
    fontWeight: "600",
  },
  googleBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
    borderRadius: 12,
    marginTop: 14,
  },
  googleText: {
    fontWeight: "500",
    marginLeft: 6,
  },
  errorText: {
    color: "red",
    fontSize: 13,
    marginBottom: 8,
    marginLeft: 5,
  },
});