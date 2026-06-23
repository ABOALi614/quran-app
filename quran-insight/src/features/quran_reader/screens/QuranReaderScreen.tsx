import { ayat } from "@/core/constants/dummyData";
import { appTheme } from "@/core/theme/appTheme";
import { BottomSheetComponent } from "@/features/quran_reader/components/BottomSheetComponent";
import { VerseComponent } from "@/features/quran_reader/components/VerseComponent";
import BottomSheet from "@gorhom/bottom-sheet";
import React, { useRef, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";

export const QuranReaderScreen = () => {
  const [selectedAyahId, setSelectedAyahId] = useState<number | null>(null);
  const bottomSheetRef = useRef<BottomSheet>(null);

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {ayat.map((ayah) => (
          <VerseComponent
            key={ayah.id}
            ayah={ayah}
            isActive={selectedAyahId === ayah.id}
            onLongPress={() => {
              setSelectedAyahId(ayah.id);
              bottomSheetRef.current?.expand();
            }}
          />
        ))}
      </ScrollView>
      <BottomSheetComponent ref={bottomSheetRef} ayahId={selectedAyahId} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: appTheme.colors.background },
  content: { padding: 24, paddingBottom: 130, gap: 10 },
});
