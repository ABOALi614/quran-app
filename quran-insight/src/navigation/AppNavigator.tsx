import { ROUTES } from "@/core/constants/routes";
import { FavoritesScreen } from "@/features/favorites/screens/FavoritesScreen";
import { HomeScreen } from "@/features/home/screens/HomeScreen";
import { QuranReaderScreen } from "@/features/quran_reader/screens/QuranReaderScreen";
import { SettingsScreen } from "@/features/settings/screens/SettingsScreen";
import { SplashScreen } from "@/features/splash/screens/SplashScreen";
import { TafsirScreen } from "@/features/tafsir/screens/TafsirScreen";
import { UnderstandScreen } from "@/features/understand/screens/UnderstandScreen";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";

export type RootStackParamList = {
  Splash: undefined;
  Home: undefined;
  QuranReader: { surahId: number };
  Tafsir: { ayahId: number };
  Understand: { ayahId: number };
  Favorites: undefined;
  Settings: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator = () => (
  <NavigationContainer>
    <Stack.Navigator initialRouteName={ROUTES.Splash} screenOptions={{ headerShown: false, animation: "fade" }}>
      <Stack.Screen name={ROUTES.Splash} component={SplashScreen} />
      <Stack.Screen name={ROUTES.Home} component={HomeScreen} />
      <Stack.Screen name={ROUTES.QuranReader} component={QuranReaderScreen} />
      <Stack.Screen name={ROUTES.Tafsir} component={TafsirScreen} />
      <Stack.Screen name={ROUTES.Understand} component={UnderstandScreen} />
      <Stack.Screen name={ROUTES.Favorites} component={FavoritesScreen} />
      <Stack.Screen name={ROUTES.Settings} component={SettingsScreen} />
    </Stack.Navigator>
  </NavigationContainer>
);
