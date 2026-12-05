import {highlightFor} from "../../engine/questionEngine";

import { useState } from "react";

import "./MutashabihatPractice.css";

import AyahDisplay from "./AyahDisplay";
import Button from "../common/Button";
import Card from "../common/Card";

function MutashabihatPractice({ question, onAnswer }) {
  const [revealed, setRevealed] = useState(false);
  const [rating, setRating] = useState("");

  if (!question) return null;

  const handleRating = (value) => {
    setRating(value);
    onAnswer?.({
      rating: value,
      questionId: question.id
    });
  };

  return (
    <div className="mutashabihat-practice">
      <div className="practice-instruction">
        حاول استحضار مواضع التشابه من ذاكرتك قبل كشف الإجابة.
      </div>

      {(question.base || [question.ayah]).map(a => <AyahDisplay key={a.id} text={a.text} highlightedText={highlightFor(a,question.matches.filter(b=>b.id!==a.id).concat(question.base||[]).filter(b=>b.id!==a.id))} surah={a.surah} ayahNumber={a.number} />)}

      {!revealed ? (
        <Button onClick={() => setRevealed(true)}>
          إظهار المتشابهات
        </Button>
      ) : (
        <Card className="similar-ayahs-card">
          <h3>مواضع التشابه</h3>

          {question.matches.map((match, index) => (
            <div className="similar-ayah-item" key={match.id || index}>
              <div className="similar-ayah-number">
                {index + 1}
              </div>

              <div>
                <AyahDisplay text={match.text} highlightedText={highlightFor(match,question.base||[question.ayah])}/>
                <small>
                  سورة {match.surah} - آية {match.number}
                </small>
              </div>
            </div>
          ))}
        </Card>
      )}

      {revealed && (
        <div className="recall-rating">
          <h3>كيف كان استحضارك؟</h3>

          <div className="rating-actions">
            <Button
              variant={rating === "independent" ? "primary" : "outline"}
              onClick={() => handleRating("independent")}
              disabled={Boolean(rating)}
            >
              استحضرتها
            </Button>

            <Button
              variant={rating === "assisted" ? "primary" : "outline"}
              onClick={() => handleRating("assisted")}
              disabled={Boolean(rating)}
            >
              احتجت إلى مساعدة
            </Button>
            <Button variant="outline" onClick={() => handleRating("incorrect")} disabled={Boolean(rating)}>لم أستحضرها</Button>
          </div>
        </div>
      )}
    </div>
  );
}

export default MutashabihatPractice;
