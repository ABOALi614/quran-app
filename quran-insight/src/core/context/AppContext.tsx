import { FavoriteVerse } from "@/core/models";
import React, { createContext, ReactNode, useContext, useMemo, useState } from "react";

type ThemeMode = "light" | "dark";

interface AppContextValue {
  favorites: FavoriteVerse[];
  themeMode: ThemeMode;
  fontSizeScale: number;
  selectedTafsir: string;
  addFavorite: (favorite: FavoriteVerse) => void;
  removeFavorite: (id: string) => void;
  setThemeMode: (theme: ThemeMode) => void;
  setFontSizeScale: (value: number) => void;
  setSelectedTafsir: (source: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [favorites, setFavorites] = useState<FavoriteVerse[]>([]);
  const [themeMode, setThemeMode] = useState<ThemeMode>("light");
  const [fontSizeScale, setFontSizeScale] = useState(1);
  const [selectedTafsir, setSelectedTafsir] = useState("ابن كثير");

  const value = useMemo<AppContextValue>(
    () => ({
      favorites,
      themeMode,
      fontSizeScale,
      selectedTafsir,
      addFavorite: (favorite) => setFavorites((prev) => [...prev, favorite]),
      removeFavorite: (id) => setFavorites((prev) => prev.filter((item) => item.id !== id)),
      setThemeMode,
      setFontSizeScale,
      setSelectedTafsir,
    }),
    [favorites, themeMode, fontSizeScale, selectedTafsir],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used inside AppProvider");
  }
  return context;
};
