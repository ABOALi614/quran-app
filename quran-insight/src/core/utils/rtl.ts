import { I18nManager, Platform } from "react-native";

export const configureRTL = () => {
  if (!I18nManager.isRTL && Platform.OS !== "web") {
    I18nManager.allowRTL(true);
    // App restart may be required on first launch.
    I18nManager.forceRTL(true);
  }
};
