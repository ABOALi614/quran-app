import { appTheme } from "@/core/theme/appTheme";
import { UnderstandCard } from "@/features/understand/components/UnderstandCard";
import React from "react";
import { StyleSheet, View } from "react-native";

export const UnderstandScreen = () => (
  <View style={styles.container}>
    <UnderstandCard title="الرسالة الأساسية" body="القرآن هدى واضح لمن طلب الحق بصدق." />
    <UnderstandCard title="درس عملي" body="خصص دقيقة للتدبر قبل مواصلة التلاوة." />
    <UnderstandCard title="ملخص قصير" body="هداية، طمأنينة، ومسار واضح للحياة." />
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: appTheme.colors.background, padding: 24, gap: 12 },
});
