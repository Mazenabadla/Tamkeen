
import { useState } from "react";

import "./DifferenceDetection.css";

import AyahDisplay from "./AyahDisplay";
import AnswerOptions from "./AnswerOptions";
import Button from "../common/Button";

function DifferenceDetection({ question, onAnswer }) {
  const [selected, setSelected] = useState([]);
  const [checked, setChecked] = useState(false);

  if (!question) return null;

  const selectAnswer = (value) => {
    if (checked) return;
    setSelected([value]);
  };

  const checkAnswer = () => {
    if (checked || selected.length === 0) return;

    setChecked(true);

    onAnswer?.({
      correct: selected[0] === question.correctAnswer,
      selected: selected[0],
      correctAnswer: question.correctAnswer,
      questionId: question.id
    });
  };

  return (
    <div className="difference-detection">
      <div className="difference-ayahs">
        {question.ayahs.map((ayah, index) => (
          <AyahDisplay
            key={ayah.id || index}
            label={`الموضع ${index + 1}`}
            text={checked ? (ayah.originalText || ayah.text) : ayah.text}
            surah={ayah.surah}
            ayahNumber={ayah.number}
          />
        ))}
      </div>

      <p className="difference-instruction">
        اختر الكلمة أو العبارة المناسبة لإكمال الموضع.
      </p>

      <AnswerOptions
        options={question.options.map((option) => ({
          value: option,
          label: option
        }))}
        selectedOptions={selected}
        onSelect={selectAnswer}
        checked={checked}
        correctAnswers={[question.correctAnswer]}
      />

      {!checked && (
        <Button onClick={checkAnswer} disabled={selected.length === 0}>
          تحقق من الإجابة
        </Button>
      )}

      {checked && (
        <div className="difference-feedback">
          {selected[0] === question.correctAnswer
            ? "إجابة صحيحة، أحسنت!"
            : `الإجابة الصحيحة: ${question.correctAnswer}`}
        </div>
      )}
    </div>
  );
}

export default DifferenceDetection;
