import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useTheme } from "../context/ThemeContext"; // 👈 ADD

export default function OtpScreen() {
  const { theme } = useTheme(); // 👈 ADD
  const isDark = theme === "dark"; // 👈 ADD

  const { type } = useLocalSearchParams();

  const [otp, setOtp] = useState(["", "", "", ""]);
  const [timer, setTimer] = useState(30);
  const [loading, setLoading] = useState(false);

  const inputs = useRef<TextInput[]>([]);

  // 🔥 COLORS
  const colors = {
    background: isDark ? "#0f172a" : "#F4FAFF",
    text: isDark ? "#ffffff" : "#222",
    subText: isDark ? "#94a3b8" : "#666",
    boxBg: isDark ? "#1e293b" : "#fff",
    border: isDark ? "#334155" : "#DCE9F9",
    button: "#2F80ED",
  };

  useEffect(() => {
    if (timer === 0) return;

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = (text: string, index: number) => {
    if (!/^\d*$/.test(text)) return;

    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < 3) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleVerify = () => {
    const enteredOtp = otp.join("");
    if (enteredOtp.length < 4) return;

    setLoading(true);

    setTimeout(() => {
      setLoading(false);

      if (type === "signup") {
        router.replace("/drawer/home");
      } else if (type === "forgot") {
        router.replace("/auth/reset-password");
      } else {
        router.replace("/(tabs)/home");
      }
    }, 1200);
  };

  const resendOtp = () => {
    setOtp(["", "", "", ""]);
    setTimer(30);
    inputs.current[0]?.focus();
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>
        Verify OTP
      </Text>

      <Text style={[styles.subtitle, { color: colors.subText }]}>
        Enter the 4 digit code sent to your number
      </Text>

      <View style={styles.otpRow}>
        {otp.map((value, index) => (
          <TextInput
            key={index}
            ref={(ref) => {
              if (ref) inputs.current[index] = ref;
            }}
            style={[
              styles.otpBox,
              {
                backgroundColor: colors.boxBg,
                borderColor: colors.border,
                color: colors.text,
              },
            ]}
            keyboardType="number-pad"
            maxLength={1}
            value={value}
            onChangeText={(text) => handleChange(text, index)}
          />
        ))}
      </View>

      {timer > 0 ? (
        <Text style={[styles.timerText, { color: colors.subText }]}>
          Resend OTP in 00:{timer < 10 ? `0${timer}` : timer}
        </Text>
      ) : (
        <TouchableOpacity onPress={resendOtp}>
          <Text style={styles.resendText}>Resend OTP</Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity
        style={[styles.verifyBtn, { backgroundColor: colors.button }]}
        onPress={handleVerify}
        disabled={loading}
        activeOpacity={0.8}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.verifyText}>Verify & Continue</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    textAlign: "center",
    marginBottom: 30,
  },
  otpRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  otpBox: {
    width: 56,
    height: 56,
    borderRadius: 12,
    borderWidth: 1,
    textAlign: "center",
    fontSize: 20,
    fontWeight: "600",
  },
  timerText: {
    textAlign: "center",
    marginBottom: 24,
  },
  resendText: {
    textAlign: "center",
    color: "#2F80ED",
    fontWeight: "600",
    marginBottom: 24,
  },
  verifyBtn: {
    height: 52,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  verifyText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});