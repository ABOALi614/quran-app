import { Ayah } from "@/core/models";
import { appTheme } from "@/core/theme/appTheme";
import React, { memo } from "react";
import { Pressable, StyleSheet, Text } from "react-native";

interface Props {
  ayah: Ayah;
  isActive: boolean;
  onLongPress: () => void;
}

export const VerseComponent = memo(({ ayah, isActive, onLongPress }: Props) => (
  <Pressable style={[styles.container, isActive && styles.active]} onLongPress={onLongPress} delayLongPress={220}>
    <Text style={styles.text}>
      {ayah.textArabic} <Text style={styles.badge}>{ayah.ayahNumber}</Text>
    </Text>
  </Pressable>
));

const styles = StyleSheet.create({
  container: { padding: 12, borderRadius: 12 },
  active: { backgroundColor: "rgba(141,170,145,0.15)", borderRightWidth: 3, borderColor: appTheme.colors.primary },
  text: { ...appTheme.textStyles.arabicReading, textAlign: "right" },
  badge: { color: appTheme.colors.primary, fontWeight: "700", fontSize: 16 },
});
