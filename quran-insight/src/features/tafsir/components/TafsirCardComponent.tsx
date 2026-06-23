import { appTheme } from "@/core/theme/appTheme";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export const TafsirCardComponent = ({ source, text }: { source: string; text: string }) => (
  <View style={styles.card}>
    <Text style={styles.source}>{source}</Text>
    <Text style={styles.text}>{text}</Text>
  </View>
);

const styles = StyleSheet.create({
  card: { backgroundColor: "#fff", borderRadius: 16, borderWidth: 1, borderColor: "#E8E3D9", padding: 16 },
  source: { ...appTheme.textStyles.headline, fontSize: 20, marginBottom: 10, textAlign: "right" },
  text: { ...appTheme.textStyles.body, lineHeight: 28, textAlign: "right" },
});
