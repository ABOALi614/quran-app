import React from "react";
import { StyleSheet, Text, View } from "react-native";

export const EmptyState = ({ message }: { message: string }) => (
  <View style={styles.container}>
    <Text style={styles.text}>{message}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { padding: 24, alignItems: "center", justifyContent: "center" },
  text: { fontSize: 16, color: "#5f5e5b", textAlign: "center" },
});
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export const EmptyState = ({ message }: { message: string }) => (
  <View style={styles.container}>
    <Text style={styles.text}>{message}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { padding: 24, alignItems: "center", justifyContent: "center" },
  text: { fontSize: 16, color: "#5f5e5b", textAlign: "center" },
});
