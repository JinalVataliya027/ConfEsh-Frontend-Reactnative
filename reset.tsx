import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleReset = () => {
    if (!password || password.length < 6) return;
    if (password !== confirm) return;

    setSuccess(true);

    setTimeout(() => {
      router.replace("/home");
    }, 1200);
  };

  return (
    <LinearGradient colors={["#eef2ff", "#f7f9ff"]} style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Create New Password</Text>

        {/* New Password */}
        <View style={styles.inputBox}>
          <Ionicons name="lock-closed-outline" size={20} color="#7b8bb2" />
          <TextInput
            placeholder="New Password"
            secureTextEntry={!show}
            style={styles.input}
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity onPress={() => setShow(!show)}>
            <Ionicons
              name={show ? "eye-outline" : "eye-off-outline"}
              size={18}
              color="#7b8bb2"
            />
          </TouchableOpacity>
        </View>

        {/* Confirm Password */}
        <View style={styles.inputBox}>
          <Ionicons name="lock-closed-outline" size={20} color="#7b8bb2" />
          <TextInput
            placeholder="Confirm Password"
            secureTextEntry
            style={styles.input}
            value={confirm}
            onChangeText={setConfirm}
          />
        </View>

        {/* Button */}
        <TouchableOpacity style={styles.button} onPress={handleReset}>
          <Text style={styles.btnText}>Reset Password</Text>
        </TouchableOpacity>

        {success && (
          <Text style={styles.successText}>
            Password updated successfully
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
    backgroundColor: "#fff",
    borderRadius: 20,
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
    backgroundColor: "#f4f6ff",
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 52,
    marginBottom: 14,
  },
  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
  },
  button: {
    backgroundColor: "#4f7cff",
    height: 52,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 8,
  },
  btnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  successText: {
    marginTop: 14,
    textAlign: "center",
    color: "#16a34a",
    fontWeight: "600",
  },
});
