
import "./QuickStats.css";
import Card from "../common/Card";

function QuickStats({data = {}}) {
const stats = [
  {
    label: "الجلسات المكتملة",
    value: data.sessions ?? 0,
    icon: "◷"
  },
  {
    label: "الأسئلة المجابة",
    value: data.totalQuestions ?? 0,
    icon: "✓"
  },
  {
    label: "الإجابات الصحيحة",
    value: data.correct ?? 0,
    icon: "★"
  },
  {
    label: "نسبة النجاح",
    value: `${data.totalQuestions ? Math.round(100 * data.correct / data.totalQuestions) : 0}%`,
    icon: "%"
  }
];


  return (
    <section className="quick-stats">
      <div className="section-heading">
        <h3>ملخص إنجازك</h3>
        <span>إحصائياتك الفعلية</span>
      </div>

      <div className="quick-stats-grid">
        {stats.map((stat) => (
          <Card key={stat.label} className="quick-stat-card">
            <div className="quick-stat-icon">{stat.icon}</div>

            <div>
              <strong>{stat.value}</strong>
              <p>{stat.label}</p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

export default QuickStats;
