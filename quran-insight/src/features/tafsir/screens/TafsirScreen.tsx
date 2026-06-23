import { tafasir } from "@/core/constants/dummyData";
import { appTheme } from "@/core/theme/appTheme";
import { TafsirCardComponent } from "@/features/tafsir/components/TafsirCardComponent";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export const TafsirScreen = () => {
  const tafsir = tafasir[0];
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.ayahBlock}>
        <Text style={styles.ayah}>ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِّلْمُتَّقِينَ</Text>
      </View>
      <TafsirCardComponent source={`تفسير ${tafsir.source}`} text={tafsir.text} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: appTheme.colors.background },
  content: { padding: 24, gap: 16 },
  ayahBlock: { padding: 18, backgroundColor: "#fff", borderRadius: 16, borderWidth: 1, borderColor: "#E8E3D9" },
  ayah: { ...appTheme.textStyles.arabicReading, textAlign: "center" },
});
