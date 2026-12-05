import corpus from './quran-uthmani.json';
import groups from './processed/training-groups.json';
export const surahs = corpus.surahs;
export const allSurahs = surahs.map(s => s.name);
export const ayahs = [null, ...surahs.flatMap(s => s.ayahs.filter(a => a.number > 0).map(a => ({...a, id: `${s.number}:${a.number}`, surah: s.name, surahNumber: s.number})))];
export const trainingGroups = groups.map(g => ({...g, locations: g.locations.map(ids => ids.map(id => ayahs[id]))}));
