import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { homeColors as colors } from "../theme";
import useAuth from "../context/auth-context/useAuth";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RegisterScreen({ navigation }) {
  const { register } = useAuth();

  const [values, setValues] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const changeHandler = (name, value) => {
    setValues((state) => ({
      ...state,
      [name]: value,
    }));
  };

  const submitHandler = async () => {
    const { fullName, email, password, confirmPassword } = values;

    if (!fullName.trim() || fullName.trim().length < 2) {
      Alert.alert(
        "Invalid name",
        "Full name is required and must contain at least 2 characters.",
      );
      return;
    }

    // 2. Email: required + valid email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim() || !emailRegex.test(email.trim())) {
      Alert.alert("Invalid email", "Please enter a valid email address.");
      return;
    }

    if (!password || password.length < 4) {
      Alert.alert(
        "Invalid password",
        "Password must contain at least 6 characters.",
      );
      return;
    }

    if (!confirmPassword || password !== confirmPassword) {
      Alert.alert(
        "Password mismatch",
        "Passwords are required and must match.",
      );
      return;
    }

    try {
      const result = await register(email.trim(), password, fullName.trim());

      if (result.session) {
        Alert.alert("Welcome!", "Your account has been created.");
        navigation.navigate("ProfileScreen");
      }
    } catch (error) {
      console.log("Registration error:", error);

      Alert.alert(
        "Registration failed",
        error.message || "Something went wrong.",
      );
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.logoContainer}>
            <Ionicons name="book-outline" size={40} color={colors.primary} />
          </View>

          <Text style={styles.title}>Create account</Text>

          <Text style={styles.subtitle}>
            Join our reading community and discover your next favourite story.
          </Text>

          <View style={styles.form}>
            <Text style={styles.label}>Full name</Text>

            <View style={styles.inputContainer}>
              <Ionicons name="person-outline" size={20} color="#999" />

              <TextInput
                style={styles.input}
                placeholder="Your full name"
                placeholderTextColor="#999"
                autoCapitalize="words"
                autoComplete="name"
                value={values.fullName}
                onChangeText={(text) => changeHandler("fullName", text)}
              />
            </View>

            <Text style={styles.label}>Email address</Text>

            <View style={styles.inputContainer}>
              <Ionicons name="mail-outline" size={20} color="#999" />

              <TextInput
                style={styles.input}
                placeholder="you@example.com"
                placeholderTextColor="#999"
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                value={values.email}
                onChangeText={(text) => changeHandler("email", text)}
              />
            </View>

            <Text style={styles.label}>Password</Text>

            <View style={styles.inputContainer}>
              <Ionicons name="lock-closed-outline" size={20} color="#999" />

              <TextInput
                style={styles.input}
                placeholder="At least 6 characters"
                placeholderTextColor="#999"
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                autoComplete="new-password"
                value={values.password}
                onChangeText={(text) => changeHandler("password", text)}
              />

              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Ionicons
                  name={showPassword ? "eye-off-outline" : "eye-outline"}
                  size={20}
                  color="#999"
                />
              </TouchableOpacity>
            </View>

            <Text style={styles.label}>Confirm password</Text>

            <View style={styles.inputContainer}>
              <Ionicons name="lock-closed-outline" size={20} color="#999" />

              <TextInput
                style={styles.input}
                placeholder="Repeat your password"
                placeholderTextColor="#999"
                secureTextEntry={!showConfirmPassword}
                autoCapitalize="none"
                autoComplete="new-password"
                value={values.confirmPassword}
                onChangeText={(text) => changeHandler("confirmPassword", text)}
              />

              <TouchableOpacity
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                <Ionicons
                  name={showConfirmPassword ? "eye-off-outline" : "eye-outline"}
                  size={20}
                  color="#999"
                />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.registerButton}
              onPress={submitHandler}
              activeOpacity={0.8}
            >
              <Text style={styles.registerButtonText}>Create Account</Text>

              <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Already have an account?</Text>

            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Text style={styles.loginText}>Log In</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.bottomText}>
            Your next favourite story starts here.
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 28,
    paddingVertical: 35,
  },
  logoContainer: {
    width: 75,
    height: 75,
    borderRadius: 22,
    backgroundColor: "#E5F3F0",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 27,
    fontWeight: "800",
    color: colors.text,
    textAlign: "center",
    marginBottom: 9,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: "center",
    lineHeight: 21,
    marginBottom: 28,
  },
  form: {
    width: "100%",
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.text,
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 52,
    marginBottom: 18,
    gap: 10,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: colors.text,
  },
  registerButton: {
    height: 54,
    backgroundColor: colors.primary,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginTop: 10,
  },
  registerButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 5,
    marginTop: 25,
  },
  footerText: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  loginText: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.primary,
  },
  bottomText: {
    fontSize: 12,
    color: "#999",
    textAlign: "center",
    marginTop: 28,
  },
});
