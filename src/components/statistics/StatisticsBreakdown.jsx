import React from "react";
import Card from "../common/Card";
import "./StatisticsBreakdown.css";

function StatisticsBreakdown({ breakdown = [] }) {
  return (
    <section className="statistics-breakdown">
      <h3>الأداء حسب نمط التدريب</h3>

      {breakdown.length === 0 ? (
        <Card>
          <p className="statistics-breakdown__empty">
            لا توجد بيانات كافية لعرض تفاصيل الأداء حتى الآن.
          </p>
        </Card>
      ) : (
        <div className="statistics-breakdown__list">
          {breakdown.map((item) => {
            const total = item.total ?? 0;
            const correct = item.correct ?? 0;
            const percentage =
              total > 0 ? Math.round((correct / total) * 100) : 0;

            return (
              <Card key={item.id}>
                <div className="statistics-breakdown__item">
                  <div className="statistics-breakdown__heading">
                    <strong>{item.label}</strong>
                    <span>{percentage}%</span>
                  </div>

                  <div className="statistics-breakdown__track">
                    <div
                      className="statistics-breakdown__fill"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>

                  <p>
                    {correct} إجابة صحيحة من أصل {total}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default StatisticsBreakdown;