import { ROUTES } from "@/core/constants/routes";
import { appTheme } from "@/core/theme/appTheme";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";

type Props = NativeStackScreenProps<any, typeof ROUTES.Splash>;

export const SplashScreen = ({ navigation }: Props) => {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(opacity, { toValue: 1, duration: 900, useNativeDriver: true }),
      Animated.delay(1300),
    ]).start(() => {
      navigation.replace(ROUTES.Home);
    });
  }, [navigation, opacity]);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.logoCircle, { opacity }]}>
        <Text style={styles.logoIcon}>📖</Text>
      </Animated.View>
      <Animated.Text style={[styles.title, { opacity }]}>بصيرة القرآن</Animated.Text>
      <Animated.Text style={[styles.subtitle, { opacity }]}>وضوح مقدس لرحلتك اليومية في التأمل</Animated.Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: appTheme.colors.background, padding: 24 },
  logoCircle: {
    width: 128,
    height: 128,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: appTheme.colors.surface,
    borderWidth: 1,
    borderColor: appTheme.colors.outline,
    marginBottom: 24,
  },
  logoIcon: { fontSize: 54 },
  title: { ...appTheme.textStyles.arabicDisplay, textAlign: "center", fontSize: 52 },
  subtitle: { ...appTheme.textStyles.body, color: appTheme.colors.secondary, textAlign: "center", marginTop: 12 },
});
