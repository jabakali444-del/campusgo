import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { colors, shadows } from "../constants/theme";
export function Title({ children, subtitle }) {
  return (
    <View style={styles.titleWrap}>
      <Text
        allowFontScaling={false}
        numberOfLines={2}
        adjustsFontSizeToFit
        minimumFontScale={0.82}
        style={styles.title}
      >
        {children}
      </Text>
      {subtitle ? (
        <Text allowFontScaling={false} style={styles.subtitle}>
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
}
export function Button({
  title,
  onPress,
  disabled = false,
  secondary = false,
  style,
  textStyle,
  accessibilityLabel,
  selected,
  accessibilityState = {},
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.82}
      disabled={disabled}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || title}
      accessibilityState={{ disabled, selected, ...accessibilityState }}
      style={[
        styles.button,
        secondary && styles.secondaryButton,
        !secondary && shadows.button,
        disabled && { opacity: 0.48 },
        style,
      ]}
    >
      <Text
        allowFontScaling={false}
        style={[
          styles.buttonText,
          secondary && { color: colors.navy },
          textStyle,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}
export function Field({ label, error, ...props }) {
  return (
    <View style={styles.fieldWrap}>
      <Text allowFontScaling={false} style={styles.label}>
        {label}
      </Text>
      <TextInput
        allowFontScaling={false}
        placeholderTextColor="#77869A"
        autoCapitalize="none"
        accessibilityLabel={label}
        accessibilityState={{ invalid: !!error }}
        {...props}
        style={[styles.input, error && styles.inputError, props.style]}
      />
      {error ? (
        <Text
          allowFontScaling={false}
          accessibilityRole="alert"
          style={styles.errorText}
        >
          {error}
        </Text>
      ) : null}
    </View>
  );
}
export function Card({ children, style }) {
  return <View style={[styles.card, shadows.glass, style]}>{children}</View>;
}
export function Price({ value }) {
  const amount =
    typeof value === "number"
      ? value
      : value === null || value === undefined || value === ""
        ? NaN
        : Number(value);
  const valid = Number.isFinite(amount) && amount >= 0;
  return (
    <Text
      accessibilityLabel={
        valid ? `Price $${amount.toFixed(2)}` : "Price unavailable"
      }
      style={{ fontWeight: "800", color: valid ? colors.navy : colors.danger }}
    >
      {valid ? `$${amount.toFixed(2)}` : "Price unavailable"}
    </Text>
  );
}
export function BrandLockup({ large = false }) {
  return (
    <View style={[styles.brandLockup, large && styles.brandLockupLarge]}>
      <View style={[styles.uaMark, large && styles.uaMarkLarge]}>
        <Text style={[styles.uaLetters, large && styles.uaLettersLarge]}>
          UA
        </Text>
        <View style={styles.uaUnderline} />
      </View>
      <View style={styles.brandWords}>
        <Text
          style={[styles.universityName, large && styles.universityNameLarge]}
        >
          Université Antonine
        </Text>
        <Text style={styles.campusName}>
          Campus <Text style={styles.campusAccent}>on Go</Text>
        </Text>
      </View>
    </View>
  );
}
export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  page: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  titleWrap: { marginBottom: 12 },
  title: {
    fontSize: 23,
    fontWeight: "800",
    color: colors.navy,
    letterSpacing: -0.4,
  },
  subtitle: { color: colors.muted, marginTop: 4, fontSize: 13, lineHeight: 18 },
  button: {
    minHeight: 42,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: colors.blue,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 6,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.7)",
  },
  secondaryButton: {
    backgroundColor: "rgba(255,255,255,0.94)",
    borderColor: "rgba(205,218,236,0.95)",
    ...shadows.glass,
  },
  buttonText: {
    color: "white",
    fontSize: 13,
    fontWeight: "800",
    textAlign: "center",
    flexShrink: 1,
  },
  fieldWrap: { marginBottom: 10 },
  input: {
    minHeight: 42,
    borderColor: "rgba(190,204,223,0.82)",
    borderWidth: 1,
    borderRadius: 13,
    backgroundColor: "rgba(255,255,255,0.94)",
    paddingHorizontal: 13,
    paddingVertical: 10,
    color: colors.navy,
    shadowColor: "#253B5A",
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  inputError: { borderColor: colors.danger, borderWidth: 1.5 },
  errorText: { color: colors.danger, fontSize: 12, marginTop: 4 },
  label: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.navy,
    marginBottom: 5,
  },
  card: {
    backgroundColor: colors.glass,
    borderRadius: 16,
    padding: 12,
    marginBottom: 9,
    borderWidth: 1,
    borderColor: colors.line,
  },
  muted: { color: colors.muted, fontSize: 13 },
  section: {
    color: colors.navy,
    fontSize: 15,
    fontWeight: "800",
    marginTop: 8,
    marginBottom: 6,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
  },
  formRow: { flexDirection: "row", gap: 8 },
  choiceGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginBottom: 6,
  },
  choiceCell: { width: "48%" },
  horizontalList: { flexGrow: 0, marginBottom: 6 },
  chip: {
    minHeight: 38,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 17,
    marginRight: 6,
    backgroundColor: "rgba(255,255,255,0.94)",
    borderWidth: 1,
    borderColor: "rgba(210,221,236,0.9)",
  },
  chipSelected: { backgroundColor: colors.blue, borderColor: colors.blue },
  chipText: { fontSize: 11, fontWeight: "700", color: colors.navy },
  chipTextSelected: { color: colors.white },
  brandRow: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
  storeIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: colors.pale,
    alignItems: "center",
    justifyContent: "center",
  },
  itemTitle: { fontSize: 15, fontWeight: "800", color: colors.navy },
  brandLockup: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 14,
    backgroundColor: colors.blue,
  },
  brandLockupLarge: {
    alignSelf: "center",
    paddingHorizontal: 16,
    paddingVertical: 13,
    borderRadius: 18,
    marginBottom: 5,
  },
  uaMark: {
    width: 39,
    height: 34,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
    borderRightWidth: 1,
    borderColor: "rgba(255,255,255,0.44)",
  },
  uaMarkLarge: { width: 60, height: 54, marginRight: 13 },
  uaLetters: {
    color: "white",
    fontFamily: "Georgia",
    fontSize: 24,
    fontWeight: "400",
    letterSpacing: -3,
  },
  uaLettersLarge: { fontSize: 38, letterSpacing: -5 },
  uaUnderline: {
    position: "absolute",
    bottom: 0,
    left: 1,
    right: 5,
    height: 1,
    backgroundColor: "rgba(255,255,255,0.72)",
  },
  brandWords: { flexShrink: 1 },
  universityName: {
    color: "white",
    fontFamily: "Georgia",
    fontSize: 12,
    letterSpacing: 0.15,
  },
  universityNameLarge: { fontSize: 16 },
  campusName: { color: "white", fontSize: 12, fontWeight: "800", marginTop: 2 },
  campusAccent: { color: "#FFD0C2" },
  homeWidget: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: colors.glassStrong,
  },
  widgetHeading: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  widgetMark: {
    color: colors.blue,
    fontFamily: "Georgia",
    fontSize: 15,
    fontWeight: "700",
  },
  widgetStats: { flexDirection: "row", alignItems: "center", marginTop: 9 },
  widgetStat: { flex: 1, minHeight: 44, justifyContent: "center" },
  widgetDivider: {
    width: 1,
    height: 32,
    backgroundColor: colors.line,
    marginHorizontal: 12,
  },
  widgetLabel: {
    fontSize: 9,
    color: colors.muted,
    fontWeight: "800",
    letterSpacing: 0.7,
  },
  widgetValue: {
    fontSize: 17,
    color: colors.navy,
    fontWeight: "900",
    marginTop: 1,
  },
  widgetHint: { fontSize: 11, color: colors.blue, marginTop: 6 },
  homeTopline: {
    flexDirection: "row",
    flexWrap: "wrap",
    rowGap: 8,
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  campusLocation: { fontSize: 12, color: colors.muted, fontWeight: "700" },
  homeSearch: {
    minHeight: 48,
    borderRadius: 17,
    paddingHorizontal: 14,
    marginBottom: 11,
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: colors.line,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  searchGlyph: { fontSize: 25, color: colors.blue },
  searchPlaceholder: { flex: 1, color: colors.muted, fontSize: 13 },
  searchArrow: { fontSize: 22, color: colors.blue },
  sectionHeading: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  homeOrderLink: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 9,
    paddingTop: 8,
    borderTopWidth: 1,
    borderColor: colors.line,
  },
  homeLinkText: { fontSize: 11, fontWeight: "800", color: colors.blue },
  butlerHero: { backgroundColor: colors.navy, padding: 16 },
  butlerKicker: {
    color: "#BDD5F5",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1,
  },
  butlerTitle: {
    color: colors.white,
    fontSize: 21,
    fontWeight: "800",
    marginTop: 8,
  },
  butlerCopy: { color: "#E1EAF6", fontSize: 13, marginTop: 5 },
});
