import { surahs } from "@/core/constants/dummyData";
import { ROUTES } from "@/core/constants/routes";
import { appTheme } from "@/core/theme/appTheme";
import { SurahItemComponent } from "@/features/home/components/SurahItemComponent";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React, { useMemo, useState } from "react";
import { FlatList, StyleSheet, TextInput, View } from "react-native";

type Props = NativeStackScreenProps<any, typeof ROUTES.Home>;

export const HomeScreen = ({ navigation }: Props) => {
  const [query, setQuery] = useState("");
  const filtered = useMemo(
    () => surahs.filter((s) => s.nameArabic.includes(query) || s.nameEnglish.toLowerCase().includes(query.toLowerCase())),
    [query],
  );

  return (
    <View style={styles.container}>
      <TextInput style={styles.search} placeholder="ابحث عن سورة..." placeholderTextColor="#737972" value={query} onChangeText={setQuery} textAlign="right" />
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <SurahItemComponent surah={item} onPress={() => navigation.navigate(ROUTES.QuranReader, { surahId: item.id })} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: appTheme.colors.background, padding: 24 },
  search: {
    backgroundColor: "#fff",
    borderColor: appTheme.colors.outline,
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 18,
  },
});
