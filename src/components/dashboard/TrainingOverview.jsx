
import "./TrainingOverview.css";
import Card from "../common/Card";
import Button from "../common/Button";

const trainingModes = [
  {
    id: "recall",
    title: "استحضار مواضع التشابه",
    description: "اختبر قدرتك على تذكر المواضع المتشابهة.",
    icon: "◉"
  },
  {
    id: "surah",
    title: "اختيار السور الصحيحة",
    description: "حدد السور التي وردت فيها مواضع التشابه.",
    icon: "▤"
  },
  {
    id: "difference",
    title: "اكتشاف الفروق",
    description: "ميز الكلمات والعبارات المختلفة بين الآيات.",
    icon: "⇄"
  }
];

function TrainingOverview({ onNavigate }) {
  return (
    <section className="training-overview">
      <div className="section-heading">
        <h3>أنماط التدريب</h3>
        <span>اختر طريقة مراجعتك</span>
      </div>

      <div className="training-overview-grid">
        {trainingModes.map((mode) => (
          <Card key={mode.id} className="training-overview-card">
            <div className="training-mode-icon">{mode.icon}</div>

            <h4>{mode.title}</h4>
            <p>{mode.description}</p>

            <Button
              variant="outline"
              onClick={() => onNavigate("training")}
            >
              ابدأ التدريب
            </Button>
          </Card>
        ))}
      </div>
    </section>
  );
}

export default TrainingOverview;
