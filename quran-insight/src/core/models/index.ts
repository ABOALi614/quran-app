export interface Surah {
  id: number;
  nameArabic: string;
  nameEnglish: string;
  versesCount: number;
  revelationType: "مكية" | "مدنية";
}

export interface Ayah {
  id: number;
  surahId: number;
  ayahNumber: number;
  textArabic: string;
  translation: string;
}

export interface Tafsir {
  ayahId: number;
  source: string;
  text: string;
}

export interface FavoriteVerse {
  id: string;
  surahId: number;
  ayahId: number;
  createdAt: string;
}
