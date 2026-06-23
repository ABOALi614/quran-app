import { appTheme } from "@/core/theme/appTheme";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export const FavoritesItemComponent = ({ text, onRemove }: { text: string; onRemove: () => void }) => (
  <View style={styles.item}>
    <Text style={styles.text}>{text}</Text>
    <Pressable onPress={onRemove}>
      <Text style={styles.remove}>حذف</Text>
    </Pressable>
  </View>
);

const styles = StyleSheet.create({
  item: { backgroundColor: "#fff", borderRadius: 16, padding: 14, borderWidth: 1, borderColor: "#E8E3D9", flexDirection: "row-reverse", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
  text: { ...appTheme.textStyles.body, textAlign: "right", flex: 1 },
  remove: { color: "#ba1a1a", fontWeight: "700", marginLeft: 10 },
});
