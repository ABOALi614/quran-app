import { ROUTES } from "@/core/constants/routes";
import { appTheme } from "@/core/theme/appTheme";
import BottomSheet from "@gorhom/bottom-sheet";
import { useNavigation } from "@react-navigation/native";
import React, { forwardRef, useMemo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export const BottomSheetComponent = forwardRef<BottomSheet, { ayahId: number | null }>(({ ayahId }, ref) => {
  const navigation = useNavigation<any>();
  const snapPoints = useMemo(() => ["48%"], []);
  const go = (route: string) => ayahId && navigation.navigate(route, { ayahId });

  return (
    <BottomSheet ref={ref} index={-1} snapPoints={snapPoints} enablePanDownToClose backgroundStyle={styles.sheet}>
      <View style={styles.content}>
        <Text style={styles.title}>رؤى الآية</Text>
        <View style={styles.grid}>
          <Action title="التفسير" onPress={() => go(ROUTES.Tafsir)} />
          <Action title="أسباب النزول" onPress={() => {}} />
          <Action title="دروس مستفادة" onPress={() => {}} />
          <Action title="فهم في ٣٠ ثانية" onPress={() => go(ROUTES.Understand)} highlighted />
          <Action title="تلاوة صوتية" onPress={() => {}} />
          <Action title="حفظ الآية" onPress={() => {}} />
          <Action title="مشاركة" onPress={() => {}} />
        </View>
      </View>
    </BottomSheet>
  );
});

const Action = ({ title, onPress, highlighted = false }: { title: string; onPress: () => void; highlighted?: boolean }) => (
  <Pressable style={[styles.action, highlighted && styles.highlighted]} onPress={onPress}>
    <Text style={[styles.actionText, highlighted && styles.highlightedText]}>{title}</Text>
  </Pressable>
);

const styles = StyleSheet.create({
  sheet: { backgroundColor: "#fff" },
  content: { flex: 1, paddingHorizontal: 20, paddingTop: 8 },
  title: { ...appTheme.textStyles.headline, textAlign: "right", marginBottom: 10, color: appTheme.colors.primary },
  grid: { flexDirection: "row-reverse", flexWrap: "wrap", justifyContent: "space-between" },
  action: { width: "48%", borderWidth: 1, borderColor: appTheme.colors.outline, borderRadius: 16, paddingVertical: 12, paddingHorizontal: 8, marginBottom: 10 },
  actionText: { textAlign: "center", ...appTheme.textStyles.body },
  highlighted: { backgroundColor: appTheme.colors.primary, borderColor: appTheme.colors.primary },
  highlightedText: { color: "#fff", fontWeight: "700" },
});
