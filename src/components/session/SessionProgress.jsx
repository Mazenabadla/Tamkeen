import React from "react";
import "./SessionProgress.css";

function SessionProgress({
  currentQuestion = 0,
  totalQuestions = 10,
  completedQuestions = 0,
}) {
  const progress =
    totalQuestions > 0
      ? Math.min((completedQuestions / totalQuestions) * 100, 100)
      : 0;

  return (
    <section className="session-progress">
      <div className="session-progress__info">
        <span>تقدم الجولة</span>
        <strong>
          {completedQuestions} / {totalQuestions}
        </strong>
      </div>

      <div
        className="session-progress__track"
        role="progressbar"
        aria-valuenow={completedQuestions}
        aria-valuemin={0}
        aria-valuemax={totalQuestions}
      >
        <div
          className="session-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="session-progress__details">
        <span>
          السؤال الحالي: {Math.min(currentQuestion, totalQuestions)} من{" "}
          {totalQuestions}
        </span>

        <span>
          متبقٍ: {Math.max(totalQuestions - completedQuestions, 0)}
        </span>
      </div>
    </section>
  );
}

export default SessionProgress;