
import quranData from "../data/quran-uthmani.json";

function buildAyahMap() {
  const ayahMap = {};
  let globalAyahNumber = 0;

  quranData.surahs.forEach((surah) => {
    surah.ayahs.forEach((ayah) => {
      if (ayah.number === 0) return;

      globalAyahNumber += 1;

      ayahMap[globalAyahNumber] = {
        globalNumber: globalAyahNumber,
        surahNumber: surah.number,
        surahName: surah.name,
        ayahNumber: ayah.number,
        text: ayah.text,
      };
    });
  });

  return ayahMap;
}

const ayahMap = buildAyahMap();

export function getAyahByGlobalNumber(globalNumber) {
  return ayahMap[globalNumber] || null;
}
