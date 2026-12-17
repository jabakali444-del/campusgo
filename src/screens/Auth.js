import React, { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  BrandLockup,
  Button,
  Card,
  Field,
  Title,
  styles,
} from "../components/UI";
import { useApp } from "../context/AppContext";
import { validateUniversityEmail } from "../utils/rules.cjs";

const isValidUniversityId = (value) => /^\d{9}$/.test(value);
const digitsOnly = (value) => value.replace(/\D/g, "").slice(0, 9);

export function LoginScreen({ navigation }) {
  const { login } = useApp();
  const [universityId, setUniversityId] = useState("");
  const [password, setPassword] = useState("");
  const [attempted, setAttempted] = useState(false);
  const [authError, setAuthError] = useState("");
  const idError =
    attempted && !isValidUniversityId(universityId)
      ? "Enter exactly 9 numbers."
      : undefined;
  const passwordError =
    attempted && password.length < 6
      ? "Enter at least 6 characters."
      : undefined;
  function submit() {
    setAttempted(true);
    setAuthError("");
    if (!isValidUniversityId(universityId) || password.length < 6) return;
    if (!login(universityId.trim(), password)) {
      setAuthError(
        "The ID or password is incorrect. Create an account if you are new.",
      );
    }
  }
  return (
    <SafeAreaView edges={["top", "bottom"]} style={styles.screen}>
      <ScrollView
        contentContainerStyle={[
          styles.page,
          { justifyContent: "center", paddingVertical: 28 },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={{ alignItems: "center", marginBottom: 22 }}>
          <BrandLockup large />
          <Text style={styles.muted}>
            Your campus. Your order. Right on time.
          </Text>
        </View>
        <Card>
          <Title subtitle="University students and staff">Welcome back</Title>
          <Field
            label="University ID"
            value={universityId}
            onChangeText={(value) => setUniversityId(digitsOnly(value))}
            error={idError}
            keyboardType="number-pad"
            maxLength={9}
            placeholder="Enter your student/staff ID"
          />
          <Field
            label="Password"
            value={password}
            onChangeText={(value) => {
              setPassword(value);
              setAuthError("");
            }}
            error={passwordError}
            secureTextEntry
            placeholder="At least 6 characters"
          />
          {authError ? (
            <Text style={{ color: "#b42318", marginBottom: 12 }}>
              {authError}
            </Text>
          ) : null}
          <Button title="Sign in" onPress={submit} />
          <Button
            title="Create an account"
            secondary
            onPress={() => navigation.navigate("Signup")}
          />
        </Card>
        <Text style={{ ...styles.muted, fontSize: 12, textAlign: "center" }}>
          Simulated authentication · no real university identity verification.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

export function SignupScreen({ navigation }) {
  const { register } = useApp();
  const [data, setData] = useState({
    name: "",
    email: "",
    id: "",
    faculty: "",
    phone: "",
    password: "",
  });
  const [attempted, setAttempted] = useState(false);
  const set = (key, value) =>
    setData((current) => ({ ...current, [key]: value }));
  const errors = attempted
    ? {
        name: data.name.trim().length < 3 ? "Enter your full name." : undefined,
        email: !validateUniversityEmail(data.email)
          ? "Use a valid @ua.edu.lb address."
          : undefined,
        id: !isValidUniversityId(data.id)
          ? "Enter exactly 9 numbers."
          : undefined,
        faculty: !data.faculty.trim() ? "Enter your faculty." : undefined,
        phone: !/^\+?[0-9\s-]{7,18}$/.test(data.phone)
          ? "Enter a phone number (7–18 digits, spaces or hyphens)."
          : undefined,
        password:
          data.password.length < 6 ? "Use at least 6 characters." : undefined,
      }
    : {};
  function submit() {
    setAttempted(true);
    if (
      data.name.trim().length < 3 ||
      !validateUniversityEmail(data.email) ||
      !isValidUniversityId(data.id) ||
      !data.faculty.trim() ||
      !/^\+?[0-9\s-]{7,18}$/.test(data.phone) ||
      data.password.length < 6
    )
      return;
    const { password, ...profile } = data;
    register({ ...profile, email: data.email.trim().toLowerCase() }, password);
  }
  return (
    <SafeAreaView edges={["top", "bottom"]} style={styles.screen}>
      <ScrollView
        style={styles.page}
        contentContainerStyle={{ paddingBottom: 28 }}
        keyboardShouldPersistTaps="handled"
      >
        <Title subtitle="Create your campus profile">Join Campus on Go</Title>
        <Field
          label="Full name"
          value={data.name}
          onChangeText={(value) => set("name", value)}
          error={errors.name}
        />
        <Field
          label="University email"
          value={data.email}
          onChangeText={(value) => set("email", value)}
          error={errors.email}
          keyboardType="email-address"
        />
        <Field
          label="Student/staff ID"
          value={data.id}
          onChangeText={(value) => set("id", digitsOnly(value))}
          error={errors.id}
          keyboardType="number-pad"
          maxLength={9}
        />
        <Field
          label="Faculty"
          value={data.faculty}
          onChangeText={(value) => set("faculty", value)}
          error={errors.faculty}
        />
        <Field
          label="Phone"
          value={data.phone}
          onChangeText={(value) => set("phone", value)}
          error={errors.phone}
          keyboardType="phone-pad"
        />
        <Field
          label="Password"
          value={data.password}
          onChangeText={(value) => set("password", value)}
          error={errors.password}
          secureTextEntry
        />
        <Button title="Create account" onPress={submit} />
        <Button
          title="Back to sign in"
          secondary
          onPress={() => navigation.goBack()}
        />
        <Text
          style={{
            ...styles.muted,
            fontSize: 12,
            textAlign: "center",
            marginTop: 10,
          }}
        >
          Simulated authentication · profile saved on this device.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
