export const ROUTES = {
  Splash: "Splash",
  Home: "Home",
  QuranReader: "QuranReader",
  Tafsir: "Tafsir",
  Understand: "Understand",
  Favorites: "Favorites",
  Settings: "Settings",
} as const;

export type RouteName = (typeof ROUTES)[keyof typeof ROUTES];
