import React from "react";
import Card from "../common/Card";
import "./SessionSummary.css";

function SessionSummary({
  roundNumber = 1,
  roundStats = {},
  sessionStats = {},
  isSessionComplete = false,
}) {
  const round = {
    total: roundStats.total ?? 0,
    correct: roundStats.correct ?? 0,
    assisted: roundStats.assisted ?? 0,
    incorrect: roundStats.incorrect ?? 0,
  };

  const session = {
    total: sessionStats.total ?? 0,
    correct: sessionStats.correct ?? 0,
    assisted: sessionStats.assisted ?? 0,
    incorrect: sessionStats.incorrect ?? 0,
  };

  return (
    <section className="session-summary">
      <div className="session-summary__heading">
        <h2>
          {isSessionComplete ? "ملخص الجلسة" : `ملخص الجولة ${roundNumber}`}
        </h2>

        <p>
          {isSessionComplete
            ? "إليك إحصائيات جلستك التدريبية."
            : "انتهيت من أسئلة هذه الجولة."}
        </p>
      </div>

      <Card>
        <div className="session-summary__section">
          <h3>إحصائيات الجولة الحالية</h3>

          <div className="session-summary__stats">
            <Stat label="الأسئلة" value={round.total} />
            <Stat label="صحيحة" value={round.correct} />
            <Stat label="بمساعدة" value={round.assisted} />
            <Stat label="غير صحيحة" value={round.incorrect} />
          </div>
        </div>
      </Card>

      <Card>
        <div className="session-summary__section">
          <h3>إحصائيات الجلسة كاملة</h3>

          <div className="session-summary__stats">
            <Stat label="إجمالي الأسئلة" value={session.total} />
            <Stat label="صحيحة" value={session.correct} />
            <Stat label="بمساعدة" value={session.assisted} />
            <Stat label="غير صحيحة" value={session.incorrect} />
          </div>
        </div>
      </Card>
    </section>
  );
}

function Stat({ label, value }) {
  return (
    <div className="session-summary__stat">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

export default SessionSummary;