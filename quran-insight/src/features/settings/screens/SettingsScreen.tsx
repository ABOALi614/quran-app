import { useAppContext } from "@/core/context/AppContext";
import { appTheme } from "@/core/theme/appTheme";
import { SettingRow } from "@/features/settings/components/SettingRow";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export const SettingsScreen = () => {
  const { themeMode, setThemeMode, fontSizeScale, setFontSizeScale, selectedTafsir, setSelectedTafsir } = useAppContext();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>الإعدادات</Text>
      <SettingRow label={`الوضع: ${themeMode}`} onPress={() => setThemeMode(themeMode === "light" ? "dark" : "light")} />
      <SettingRow label={`حجم الخط: ${fontSizeScale.toFixed(1)}x`} onPress={() => setFontSizeScale(fontSizeScale >= 1.2 ? 1 : 1.2)} />
      <SettingRow label={`مصدر التفسير: ${selectedTafsir}`} onPress={() => setSelectedTafsir(selectedTafsir === "ابن كثير" ? "السعدي" : "ابن كثير")} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: appTheme.colors.background, padding: 24 },
  title: { ...appTheme.textStyles.headline, textAlign: "right", marginBottom: 16 },
});
