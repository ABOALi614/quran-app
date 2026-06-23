import { Surah } from "@/core/models";
import { appTheme } from "@/core/theme/appTheme";
import React, { memo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface Props {
  surah: Surah;
  onPress: () => void;
}

export const SurahItemComponent = memo(({ surah, onPress }: Props) => (
  <Pressable style={styles.card} onPress={onPress}>
    <View style={styles.indexBadge}>
      <Text style={styles.indexText}>{surah.id}</Text>
    </View>
    <View style={styles.content}>
      <Text style={styles.arabicName}>{surah.nameArabic}</Text>
      <Text style={styles.meta}>{surah.nameEnglish} - {surah.versesCount} آية</Text>
    </View>
  </Pressable>
));

const styles = StyleSheet.create({
  card: { flexDirection: "row-reverse", alignItems: "center", backgroundColor: "#fff", borderRadius: 16, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: "#E8E3D9" },
  indexBadge: { width: 42, height: 42, borderRadius: 21, backgroundColor: "#edf2ec", alignItems: "center", justifyContent: "center", marginLeft: 12 },
  indexText: { color: appTheme.colors.primary, fontWeight: "700" },
  content: { flex: 1, alignItems: "flex-end" },
  arabicName: { ...appTheme.textStyles.headline, fontSize: 22 },
  meta: { ...appTheme.textStyles.body, color: appTheme.colors.mutedText },
});
