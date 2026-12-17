import React from "react";
import { Text, View } from "react-native";
import { styles } from "./UI";

export function PrintJobSummary({ job }) {
  if (!job) return null;
  const mode = job.color ? "Color" : "Black and white";
  const sides = job.doubleSided ? "Double-sided" : "Single-sided";
  const binding =
    job.binding === "none" ? "No binding" : `${job.binding} binding`;

  return (
    <View style={{ marginTop: 8 }}>
      {job.sourceType === "pdf" ? (
        <Text style={styles.muted}>
          {job.documentTitle} · PDF: {job.fileName}
        </Text>
      ) : (
        <Text style={styles.muted}>Typed text: {job.text}</Text>
      )}
      <Text style={styles.muted}>
        {job.pages} printed page(s) · {job.copies} cop
        {job.copies === 1 ? "y" : "ies"} · {mode} · {sides} · {binding}
      </Text>
      {job.instructions ? (
        <Text style={styles.muted}>Instructions: {job.instructions}</Text>
      ) : null}
    </View>
  );
}
