/**
 * Tamkeen - Quranic Mutashabihat Analyzer
 *
 * Reads:
 *   src/data/quran-uthmani.json
 *   src/data/mutashabiha_data.json
 *
 * Writes:
 *   src/data/processed/mutashabihat-analysis.json
 *   reports/mutashabihat-analysis/analysis-summary.json
 *   reports/mutashabihat-analysis/review-queue.json
 *   reports/mutashabihat-analysis/groups-analysis.csv
 *
 * No external npm dependencies.
 */

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const QURAN_FILE = path.join(ROOT, "src", "data", "quran-uthmani.json");
const MUTASHABIHAT_FILE = path.join(ROOT, "src", "data", "mutashabiha_data.json");
const PROCESSED_DIR = path.join(ROOT, "src", "data", "processed");
const REPORT_DIR = path.join(ROOT, "reports", "mutashabihat-analysis");

function readJson(filePath) {
  if (!fs.existsSync(filePath)) {
    throw new Error(
      `لم يتم العثور على الملف:\n${filePath}\n` +
      "تأكد من وجود ملفي القرآن والمتشابهات داخل src/data."
    );
  }

  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function getOption(name, fallback) {
  const arg = process.argv.find((item) => item.startsWith(`--${name}=`));
  if (!arg) return fallback;
  const value = Number(arg.split("=")[1]);
  return Number.isFinite(value) && value >= 1 ? value : fallback;
}

const MAX_FREQUENCY = getOption("max-frequency", 10);
const MIN_PHRASE_LENGTH = getOption("min-phrase-length", 2);

function normalizeArabic(text) {
  return String(text || "")
    .normalize("NFC")
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, "") // tashkeel and Quranic marks
    .replace(/\u0640/g, "") // tatweel
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenize(text) {
  const normalized = normalizeArabic(text);
  return normalized ? normalized.split(" ") : [];
}

function flattenRefs(value) {
  if (Array.isArray(value)) return value.flat(Infinity).map(Number).filter(Number.isFinite);
  if (value === null || value === undefined) return [];
  const n = Number(value);
  return Number.isFinite(n) ? [n] : [];
}

function buildAyahMap(quranData) {
  const map = new Map();
  let globalNumber = 0;

  for (const surah of quranData.surahs || []) {
    for (const ayah of surah.ayahs || []) {
      // The source Quran file may contain a separate basmala record numbered 0.
      if (Number(ayah.number) === 0) continue;

      globalNumber += 1;
      map.set(globalNumber, {
        globalNumber,
        surahNumber: Number(surah.number),
        surahName: surah.name,
        ayahNumber: Number(ayah.number),
        text: ayah.text || "",
      });
    }
  }

  return map;
}

function resolveLocation(rawAyahRef, ayahMap) {
  const globalNumbers = flattenRefs(rawAyahRef);
  const references = globalNumbers.map((n) => ayahMap.get(n)).filter(Boolean);
  const missingGlobalNumbers = globalNumbers.filter((n) => !ayahMap.has(n));

  return {
    globalNumbers,
    references,
    missingGlobalNumbers,
    text: references.map((item) => item.text).join(" ").trim(),
    surahNumber: references[0]?.surahNumber ?? null,
    surahName: references[0]?.surahName ?? null,
    ayahNumber: references[0]?.ayahNumber ?? null,
    label: references.length
      ? references.map((item) => `${item.surahName} ${item.ayahNumber}`).join("، ")
      : "موضع غير معروف",
  };
}

function addFrequency(map, key, amount = 1) {
  map.set(key, (map.get(key) || 0) + amount);
}

function buildFrequencyMaps(quranData) {
  const wordFrequency = new Map();
  const phraseFrequency = new Map();

  for (const surah of quranData.surahs || []) {
    for (const ayah of surah.ayahs || []) {
      if (Number(ayah.number) === 0) continue;
      const words = tokenize(ayah.text);

      for (const word of words) addFrequency(wordFrequency, word);

      // Count contiguous phrases within each ayah, not across ayah boundaries.
      for (let size = 2; size <= 6; size += 1) {
        for (let i = 0; i <= words.length - size; i += 1) {
          addFrequency(phraseFrequency, words.slice(i, i + size).join(" "));
        }
      }
    }
  }

  return { wordFrequency, phraseFrequency };
}

function findLongestCommonPhrase(left, right) {
  let best = [];

  // Longest common contiguous token sequence.
  for (let i = 0; i < left.length; i += 1) {
    for (let j = 0; j < right.length; j += 1) {
      let length = 0;
      while (
        i + length < left.length &&
        j + length < right.length &&
        left[i + length] === right[j + length]
      ) {
        length += 1;
      }
      if (length > best.length) {
        best = left.slice(i, i + length);
      }
    }
  }

  return best;
}

function findMostDistinctivePhrase(tokens, phraseFrequency) {
  let best = { phrase: "", length: 0, frequency: Infinity };

  // Search for the rarest shared contiguous phrase of 2–6 words.
  // This still works when the full common sequence is longer than 6 words.
  for (let size = 2; size <= Math.min(6, tokens.length); size += 1) {
    for (let i = 0; i <= tokens.length - size; i += 1) {
      const phrase = tokens.slice(i, i + size).join(" ");
      const frequency = phraseFrequency.get(phrase) || 0;

      if (
        frequency < best.frequency ||
        (frequency === best.frequency && size > best.length)
      ) {
        best = { phrase, length: size, frequency };
      }
    }
  }

  return best.frequency === Infinity
    ? { phrase: "", length: 0, frequency: 0 }
    : best;
}

function compareLocations(source, target, frequencies) {
  const left = tokenize(source.text);
  const right = tokenize(target.text);
  const leftSet = new Set(left);
  const rightSet = new Set(right);

  const sharedWords = [...leftSet].filter((word) => rightSet.has(word));
  const rareSharedWords = sharedWords
    .filter((word) => (frequencies.wordFrequency.get(word) || 0) <= MAX_FREQUENCY)
    .sort((a, b) =>
      (frequencies.wordFrequency.get(a) || 0) -
      (frequencies.wordFrequency.get(b) || 0)
    );

  const phraseTokens = findLongestCommonPhrase(left, right);
  const phrase = phraseTokens.join(" ");
  const distinctivePhrase = findMostDistinctivePhrase(
    phraseTokens,
    frequencies.phraseFrequency
  );

  const unionCount = new Set([...leftSet, ...rightSet]).size;
  const jaccard = unionCount
    ? Number((sharedWords.length / unionCount).toFixed(3))
    : 0;

  const hasRarePhrase =
    distinctivePhrase.length >= MIN_PHRASE_LENGTH &&
    distinctivePhrase.frequency > 0 &&
    distinctivePhrase.frequency <= MAX_FREQUENCY;

  let category = "weak";
  if (hasRarePhrase || (rareSharedWords.length >= 2 && jaccard >= 0.25)) {
    category = "strong_candidate";
  } else if (
    phraseTokens.length >= MIN_PHRASE_LENGTH ||
    rareSharedWords.length >= 1 ||
    (sharedWords.length >= 3 && jaccard >= 0.25)
  ) {
    category = "needs_review";
  }

  return {
    category,
    sharedWordsCount: sharedWords.length,
    sharedWords,
    rareSharedWords,
    longestCommonPhrase: phrase,
    longestCommonPhraseLength: phraseTokens.length,
    distinctiveSharedPhrase: distinctivePhrase.phrase,
    distinctiveSharedPhraseLength: distinctivePhrase.length,
    phraseFrequency: distinctivePhrase.frequency,
    jaccard,
    hasRarePhrase,
  };
}

function rankCategory(category) {
  if (category === "strong_candidate") return 3;
  if (category === "needs_review") return 2;
  return 1;
}

function csvCell(value) {
  const text = Array.isArray(value) ? value.join("، ") : String(value ?? "");
  return `"${text.replace(/"/g, '""')}"`;
}

function main() {
  console.log("تمكين | تحليل بيانات المتشابهات القرآنية");
  console.log("---------------------------------------");

  const quranData = readJson(QURAN_FILE);
  const rawData = readJson(MUTASHABIHAT_FILE);
  const ayahMap = buildAyahMap(quranData);
  const frequencies = buildFrequencyMaps(quranData);

  const analyzedGroups = [];
  let rawGroupCount = 0;
  let multiAyahLocations = 0;
  let invalidLocations = 0;

  for (const [juzKey, groups] of Object.entries(rawData)) {
    if (!Array.isArray(groups)) continue;

    groups.forEach((group, index) => {
      rawGroupCount += 1;

      const source = resolveLocation(group?.src?.ayah, ayahMap);
      const matches = (group?.muts || []).map((item) =>
        resolveLocation(item?.ayah, ayahMap)
      );

      if (source.globalNumbers.length > 1) multiAyahLocations += 1;
      matches.forEach((item) => {
        if (item.globalNumbers.length > 1) multiAyahLocations += 1;
      });

      const allLocations = [source, ...matches];
      if (allLocations.some((item) => item.missingGlobalNumbers.length > 0)) {
        invalidLocations += allLocations.filter(
          (item) => item.missingGlobalNumbers.length > 0
        ).length;
      }

      const comparisons = matches.map((target) => ({
        target,
        metrics: compareLocations(source, target, frequencies),
      }));

      const best = comparisons.reduce(
        (current, item) =>
          !current ||
          rankCategory(item.metrics.category) > rankCategory(current.category) ||
          (
            rankCategory(item.metrics.category) === rankCategory(current.category) &&
            item.metrics.longestCommonPhraseLength > current.longestCommonPhraseLength
          )
            ? {
                ...item.metrics,
                category: item.metrics.category,
              }
            : current,
        null
      );

      const hasInvalidRefs = allLocations.some(
        (item) => item.missingGlobalNumbers.length > 0 || item.references.length === 0
      );

      let category = best?.category || "weak";
      if (hasInvalidRefs) category = "needs_review";

      const eligibility =
        category === "strong_candidate"
          ? "recommended_candidate"
          : category === "needs_review"
            ? "manual_review"
            : "not_recommended_by_automatic_filter";

      const id = `${juzKey}-${index}`;

      analyzedGroups.push({
        id,
        juz: Number(juzKey),
        source,
        matches: comparisons.map((item) => ({
          ...item.target,
          comparison: item.metrics,
        })),
        ctx: group?.ctx ?? null,
        analysis: {
          category,
          eligibility,
          maxFrequencyThreshold: MAX_FREQUENCY,
          bestSharedPhrase: best?.longestCommonPhrase || "",
          bestSharedPhraseLength: best?.longestCommonPhraseLength || 0,
          distinctiveSharedPhrase: best?.distinctiveSharedPhrase || "",
          distinctiveSharedPhraseLength: best?.distinctiveSharedPhraseLength || 0,
          bestSharedPhraseFrequency: best?.phraseFrequency || 0,
          rareSharedWords: best?.rareSharedWords || [],
          sharedWordsCount: best?.sharedWordsCount || 0,
          jaccard: best?.jaccard || 0,
          invalidReferences: hasInvalidRefs,
        },
      });
    });
  }

  const counts = analyzedGroups.reduce(
    (acc, group) => {
      acc[group.analysis.category] += 1;
      return acc;
    },
    { strong_candidate: 0, needs_review: 0, weak: 0 }
  );

  const summary = {
    generatedAt: new Date().toISOString(),
    sourceFiles: {
      quran: "src/data/quran-uthmani.json",
      mutashabihat: "src/data/mutashabiha_data.json",
    },
    method: {
      maxFrequencyThreshold: MAX_FREQUENCY,
      minPhraseLength: MIN_PHRASE_LENGTH,
      normalization:
        "إزالة التشكيل وعلامات الوقف والتطويل، وتوحيد أشكال الألف، مع إبقاء التاء المربوطة والهمزات الأخرى دون دمج.",
      importantLimitation:
        "التصنيف آلي استكشافي وليس حكمًا علميًا أو تفسيرًا لمعنى التشابه. يجب مراجعة المرشحات قبل اعتمادها في التدريب.",
    },
    totals: {
      quranAyahsIndexed: ayahMap.size,
      rawGroups: rawGroupCount,
      analyzedGroups: analyzedGroups.length,
      strongCandidates: counts.strong_candidate,
      needsReview: counts.needs_review,
      weakGroups: counts.weak,
      multiAyahLocations,
      invalidLocations,
      distinctWords: frequencies.wordFrequency.size,
      distinctPhrases: frequencies.phraseFrequency.size,
    },
  };

  const reviewQueue = analyzedGroups.filter(
    (group) => group.analysis.eligibility !== "recommended_candidate"
  );

  const csvRows = [
    [
      "id", "juz", "source", "matches", "category", "eligibility",
      "best_shared_phrase", "phrase_length", "phrase_frequency",
      "rare_shared_words", "shared_words_count", "jaccard", "invalid_references",
    ].join(","),
    ...analyzedGroups.map((group) => [
      group.id,
      group.juz,
      csvCell(group.source.label),
      csvCell(group.matches.map((item) => item.label)),
      group.analysis.category,
      group.analysis.eligibility,
      csvCell(group.analysis.bestSharedPhrase),
      group.analysis.bestSharedPhraseLength,
      group.analysis.bestSharedPhraseFrequency,
      csvCell(group.analysis.rareSharedWords),
      group.analysis.sharedWordsCount,
      group.analysis.jaccard,
      group.analysis.invalidReferences,
    ].join(",")),
  ];

  fs.mkdirSync(PROCESSED_DIR, { recursive: true });
  fs.mkdirSync(REPORT_DIR, { recursive: true });

  fs.writeFileSync(
    path.join(PROCESSED_DIR, "mutashabihat-analysis.json"),
    JSON.stringify({ summary, groups: analyzedGroups }, null, 2),
    "utf8"
  );

  fs.writeFileSync(
    path.join(REPORT_DIR, "analysis-summary.json"),
    JSON.stringify(summary, null, 2),
    "utf8"
  );

  fs.writeFileSync(
    path.join(REPORT_DIR, "review-queue.json"),
    JSON.stringify(reviewQueue, null, 2),
    "utf8"
  );

  fs.writeFileSync(
    path.join(REPORT_DIR, "groups-analysis.csv"),
    "\uFEFF" + csvRows.join("\n"),
    "utf8"
  );

  console.log(`عدد آيات المصحف المفهرسة: ${ayahMap.size}`);
  console.log(`إجمالي مجموعات الملف: ${rawGroupCount}`);
  console.log(`المجموعات المحللة: ${analyzedGroups.length}`);
  console.log(`مرشحات قوية: ${counts.strong_candidate}`);
  console.log(`تحتاج مراجعة: ${counts.needs_review}`);
  console.log(`ضعيفة حسب الفلتر الآلي: ${counts.weak}`);
  console.log(`مواضع متعددة الآيات: ${multiAyahLocations}`);
  console.log(`مراجع غير صالحة: ${invalidLocations}`);
  console.log("");
  console.log("اكتمل التحليل. راجع المجلد:");
  console.log("reports/mutashabihat-analysis");
  console.log("");
  console.log("تنبيه: لا تعتمد المرشحات القوية تلقائيًا قبل المراجعة البشرية.");
}

try {
  main();
} catch (error) {
  console.error("\nتعذر إكمال التحليل:");
  console.error(error.message);
  process.exitCode = 1;
}
