import React from "react";
import Card from "../common/Card";
import "./RecentSessions.css";

function RecentSessions({ sessions = [] }) {
  return (
    <section className="recent-sessions">
      <h3>آخر الجلسات</h3>

      {sessions.length === 0 ? (
        <Card>
          <p className="recent-sessions__empty">
            لم تبدأ أي جلسة تدريبية بعد.
          </p>
        </Card>
      ) : (
        <div className="recent-sessions__list">
          {sessions.map((session) => (
            <Card key={session.id}>
              <div className="recent-sessions__item">
                <div>
                  <strong>{session.title || "جلسة تدريبية"}</strong>
                  <span>{session.date || "تاريخ غير محدد"}</span>
                </div>

                <div className="recent-sessions__result">
                  <strong>{session.total ?? 0}</strong>
                  <span>سؤال</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}

export default RecentSessions;