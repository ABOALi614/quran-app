import { FavoritesItemComponent } from "@/features/favorites/components/FavoritesItemComponent";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export const FavoritesScreen = () => (
  <View style={styles.container}>
    <Text style={styles.title}>الآيات المحفوظة</Text>
    <FavoritesItemComponent text="ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ" onRemove={() => null} />
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: "#fcf9f8" },
  title: { fontSize: 24, fontWeight: "700", textAlign: "right", marginBottom: 16, color: "#4a654f" },
});
