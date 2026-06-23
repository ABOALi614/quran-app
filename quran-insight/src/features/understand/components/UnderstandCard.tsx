import React from "react";
import { StyleSheet, Text, View } from "react-native";

export const UnderstandCard = ({ title, body }: { title: string; body: string }) => (
  <View style={styles.card}>
    <Text style={styles.title}>{title}</Text>
    <Text style={styles.body}>{body}</Text>
  </View>
);

const styles = StyleSheet.create({
  card: { backgroundColor: "#fff", borderRadius: 16, borderWidth: 1, borderColor: "#E8E3D9", padding: 16 },
  title: { fontSize: 20, fontWeight: "700", textAlign: "right", color: "#4a654f", marginBottom: 8 },
  body: { fontSize: 16, textAlign: "right", color: "#1b1c1c", lineHeight: 24 },
});
