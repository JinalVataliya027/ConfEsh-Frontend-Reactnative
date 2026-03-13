import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useTheme } from "../context/ThemeContext"; // 👈 ADD THIS

export default function Signup() {
  const { theme } = useTheme(); // 👈 ADD
  const isDark = theme === "dark"; // 👈 ADD

  const [dob, setDob] = useState<Date | null>(null);
  const [showPicker, setShowPicker] = useState(false);
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [firstError, setFirstError] = useState("");
  const [lastError, setLastError] = useState("");

  // 🔥 COLORS FOR DARK/LIGHT
  const colors = {
    background: isDark ? "#0f172a" : "#EEF3FB",
    card: isDark ? "#1e293b" : "#ffffff",
    text: isDark ? "#ffffff" : "#1F2D3D",
    subText: isDark ? "#94a3b8" : "#7A8CA6",
    inputBg: isDark ? "#0b1220" : "#F8FAFF",
    border: isDark ? "#334155" : "#E3ECF6",
    error: "red",
    button: "#2F80ED",
  };

  const onDateChange = (_: any, selectedDate?: Date) => {
    setShowPicker(false);
    if (selectedDate) setDob(selectedDate);
  };

  const formatDate = (date: Date) => {
    const d = String(date.getDate()).padStart(2, "0");
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const y = date.getFullYear();
    return `${d}/${m}/${y}`;
  };

  const onContinue = () => {
    setFirstError("");
    setLastError("");

    const nameRegex = /^[A-Za-z ]+$/;

    if (!firstName.trim()) {
      setFirstError("First name is required");
      return;
    }

    if (!nameRegex.test(firstName)) {
      setFirstError("Numbers are not allowed");
      return;
    }

    if (!lastName.trim()) {
      setLastError("Last name is required");
      return;
    }

    if (!nameRegex.test(lastName)) {
      setLastError("Numbers are not allowed");
      return;
    }

    if (!phone.trim() || phone.length !== 10) {
      Alert.alert("Invalid Number", "Please enter 10-digit phone number");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      router.push("/auth/otp?type=signup");
    }, 1200);
  };

  return (
    <LinearGradient
      colors={isDark ? ["#0f172a", "#0b1220"] : ["#EEF3FB", "#F8FAFF"]}
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <View style={[styles.card, { backgroundColor: colors.card }]}>
        <Text style={[styles.title, { color: colors.text }]}>
          Create Account
        </Text>

        {/* First Name */}
        <View
          style={[
            styles.inputBox,
            { backgroundColor: colors.inputBg, borderColor: colors.border },
          ]}
        >
          <Ionicons name="person-outline" size={20} color={colors.subText} />
          <TextInput
            placeholder="First Name"
            placeholderTextColor={colors.subText}
            value={firstName}
            onChangeText={(text) => {
              setFirstName(text);
              setFirstError("");
            }}
            style={[styles.input, { color: colors.text }]}
          />
        </View>
        {firstError ? (
          <Text style={styles.errorText}>{firstError}</Text>
        ) : null}

        {/* Last Name */}
        <View
          style={[
            styles.inputBox,
            { backgroundColor: colors.inputBg, borderColor: colors.border },
          ]}
        >
          <Ionicons name="person-outline" size={20} color={colors.subText} />
          <TextInput
            placeholder="Last Name"
            placeholderTextColor={colors.subText}
            value={lastName}
            onChangeText={(text) => {
              setLastName(text);
              setLastError("");
            }}
            style={[styles.input, { color: colors.text }]}
          />
        </View>
        {lastError ? (
          <Text style={styles.errorText}>{lastError}</Text>
        ) : null}

        {/* DOB */}
        <TouchableOpacity
          style={[
            styles.inputBox,
            { backgroundColor: colors.inputBg, borderColor: colors.border },
          ]}
          activeOpacity={0.8}
          onPress={() => setShowPicker(true)}
        >
          <Ionicons name="calendar-outline" size={20} color={colors.subText} />
          <Text style={[styles.input, { color: colors.subText }]}>
            {dob ? formatDate(dob) : "DD/MM/YYYY"}
          </Text>
        </TouchableOpacity>

        {showPicker && (
          <DateTimePicker
            value={dob || new Date(2000, 0, 1)}
            mode="date"
            display={Platform.OS === "ios" ? "spinner" : "calendar"}
            maximumDate={new Date()}
            onChange={onDateChange}
          />
        )}

        {/* Phone */}
        <View
          style={[
            styles.inputBox,
            { backgroundColor: colors.inputBg, borderColor: colors.border },
          ]}
        >
          <Ionicons name="call-outline" size={20} color={colors.subText} />
          <TextInput
            placeholder="xxxxxxxxxx"
            placeholderTextColor={colors.subText}
            keyboardType="number-pad"
            maxLength={10}
            value={phone}
            onChangeText={setPhone}
            style={[styles.input, { color: colors.text }]}
          />
        </View>

        {/* Button */}
        <TouchableOpacity
          style={[styles.button, { backgroundColor: colors.button }]}
          onPress={onContinue}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Continue</Text>
          )}
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  card: { borderRadius: 26, padding: 22 },
  title: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 20,
  },
  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 8,
    borderWidth: 1,
  },
  input: { flex: 1, marginLeft: 10, fontSize: 14 },
  button: {
    marginTop: 12,
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  errorText: {
    color: "red",
    fontSize: 13,
    marginBottom: 8,
    marginLeft: 6,
  },
});