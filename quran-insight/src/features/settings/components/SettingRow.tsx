import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";

export const SettingRow = ({ label, onPress }: { label: string; onPress: () => void }) => (
  <Pressable style={styles.row} onPress={onPress}>
    <Text style={styles.text}>{label}</Text>
  </Pressable>
);

const styles = StyleSheet.create({
  row: { backgroundColor: "#fff", borderRadius: 16, padding: 16, borderWidth: 1, borderColor: "#E8E3D9", marginBottom: 10 },
  text: { fontSize: 16, textAlign: "right", color: "#1b1c1c" },
});
