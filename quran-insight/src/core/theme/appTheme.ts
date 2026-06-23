import { TextStyle } from "react-native";

export const colors = {
  primary: "#4a654f",
  secondary: "#5f5e5b",
  background: "#fcf9f8",
  surface: "#ffffff",
  outline: "#c2c8c0",
  text: "#1b1c1c",
  mutedText: "#424842",
  primaryContainer: "#8daa91",
};

export const textStyles: Record<string, TextStyle> = {
  arabicDisplay: { fontSize: 42, lineHeight: 64, fontWeight: "700", color: colors.primary },
  arabicReading: { fontSize: 30, lineHeight: 56, color: colors.text },
  headline: { fontSize: 24, lineHeight: 30, fontWeight: "700", color: colors.text },
  body: { fontSize: 16, lineHeight: 24, color: colors.text },
};

export const appTheme = { colors, textStyles };
