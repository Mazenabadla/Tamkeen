import React from "react";
import Card from "../common/Card";
import "./StatisticsOverview.css";

function StatisticsOverview({ stats = {} }) {
  const data = {
    totalQuestions: stats.totalQuestions ?? 0,
    correct: stats.correct ?? 0,
    assisted: stats.assisted ?? 0,
    incorrect: stats.incorrect ?? 0,
    sessions: stats.sessions ?? 0,
  };

  const accuracy =
    data.totalQuestions > 0
      ? Math.round((data.correct / data.totalQuestions) * 100)
      : 0;

  return (
    <section className="statistics-overview">
      <h2>إحصائياتي</h2>
      <p className="statistics-overview__description">
        نظرة عامة على أدائك في جلسات التدريب.
      </p>

      <div className="statistics-overview__grid">
        <StatCard label="إجمالي الأسئلة" value={data.totalQuestions} />
        <StatCard label="إجابات صحيحة" value={data.correct} />
        <StatCard label="إجابات بمساعدة" value={data.assisted} />
        <StatCard label="إجابات غير صحيحة" value={data.incorrect} />
        <StatCard label="الجلسات المكتملة" value={data.sessions} />
        <StatCard label="نسبة الإجابات الصحيحة" value={`${accuracy}%`} />
      </div>
    </section>
  );
}

function StatCard({ label, value }) {
  return (
    <Card>
      <div className="statistics-overview__card">
        <strong>{value}</strong>
        <span>{label}</span>
      </div>
    </Card>
  );
}

export default StatisticsOverview;