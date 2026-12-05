import {highlightFor} from "../../engine/questionEngine";

import { useState } from "react";

import "./SurahSelection.css";

import AyahDisplay from "./AyahDisplay";
import AnswerOptions from "./AnswerOptions";
import Button from "../common/Button";

function SurahSelection({ question, onAnswer }) {
  const [selected, setSelected] = useState([]);
  const [checked, setChecked] = useState(false);

  if (!question) return null;

  const toggleSurah = (value) => {
    if (checked) return;

    setSelected((previous) =>
      previous.includes(value)
        ? previous.filter((item) => item !== value)
        : [...previous, value]
    );
  };

  const checkAnswer = () => {
    if (checked) return;

    setChecked(true);

    const correct = question.correctSurahs.every((surah) =>
      selected.includes(surah)
    );

    const noWrongAnswers = selected.every((surah) =>
      question.correctSurahs.includes(surah)
    );

    onAnswer?.({
      correct: correct && noWrongAnswers,
      selected,
      correctAnswers: question.correctSurahs,
      questionId: question.id
    });
  };

  return (
    <div className="surah-selection">
      {(question.base || [question.ayah]).map(a => <AyahDisplay key={a.id} text={a.text} highlightedText={highlightFor(a,question.matches.filter(b=>b.id!==a.id).concat(question.base||[]).filter(b=>b.id!==a.id))} surah={a.surah} ayahNumber={a.number} />)}

      <p className="selection-instruction">
        اختر السور التي وردت فيها المواضع الأخرى ضمن المجموعة التدريبية.
      </p>

      <AnswerOptions
        options={question.options.map((surah) => ({
          value: surah,
          label: surah
        }))}
        selectedOptions={selected}
        onSelect={toggleSurah}
        multiple
        checked={checked}
        correctAnswers={question.correctSurahs}
      />

      {!checked && (
        <Button onClick={checkAnswer} disabled={selected.length === 0}>
          تحقق من الإجابة
        </Button>
      )}

      {checked && (
        <div className="surah-feedback">
          {question.correctSurahs.every((surah) =>
            selected.includes(surah)
          ) && selected.every((surah) =>
            question.correctSurahs.includes(surah)
          )
            ? "أحسنت! اخترت جميع السور الصحيحة."
            : "راجع الخيارات: الأخضر صحيح، والأحمر اختيار خاطئ."}
          {question.correctSurahs.some(s => !selected.includes(s)) && <p>سور لم تخترها: {question.correctSurahs.filter(s => !selected.includes(s)).join("، ")}</p>}
          {question.matches.map(a => <AyahDisplay key={a.id} text={a.text} highlightedText={highlightFor(a,question.matches.filter(b=>b.id!==a.id).concat(question.base||[]).filter(b=>b.id!==a.id))} surah={a.surah} ayahNumber={a.number} />)}
        </div>
      )}
    </div>
  );
}

export default SurahSelection;
