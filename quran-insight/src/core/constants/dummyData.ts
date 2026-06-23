import { Ayah, Surah, Tafsir } from "@/core/models";

export const surahs: Surah[] = [
  { id: 1, nameArabic: "الفاتحة", nameEnglish: "Al-Fatihah", versesCount: 7, revelationType: "مكية" },
  { id: 2, nameArabic: "البقرة", nameEnglish: "Al-Baqarah", versesCount: 286, revelationType: "مدنية" },
  { id: 3, nameArabic: "آل عمران", nameEnglish: "Ali 'Imran", versesCount: 200, revelationType: "مدنية" },
];

export const ayat: Ayah[] = [
  {
    id: 1,
    surahId: 2,
    ayahNumber: 1,
    textArabic: "الم",
    translation: "Alif, Lam, Meem.",
  },
  {
    id: 2,
    surahId: 2,
    ayahNumber: 2,
    textArabic: "ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِّلْمُتَّقِينَ",
    translation: "This is the Book about which there is no doubt, a guidance for those conscious of Allah.",
  },
];

export const tafasir: Tafsir[] = [
  {
    ayahId: 2,
    source: "ابن كثير",
    text: "هذه الآية تؤكد أن القرآن هدى للمتقين وتثبيت للقلوب.",
  },
];
