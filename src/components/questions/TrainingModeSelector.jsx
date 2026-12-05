
import "./TrainingModeSelector.css";

const modes = [
 {id:"order",number:"06",title:"ترتيب المواضع",description:"رتب الآيات حسب ورودها في المصحف.",icon:"⇅"},
 {id:"relative",number:"07",title:"الموضع النسبي",description:"حدد ثلث السورة.",icon:"◎"},
 {id:"complete",number:"04",title:"إكمال المتشابه",description:"أكمل اللفظ المختلف بالاختيار أو الكتابة.",icon:"✎"},
 {id:"location",number:"05",title:"تحديد موضع الآية",description:"اختر السورة التي وردت فيها الآية.",icon:"◎"},
  {
    id: "recall",
    number: "01",
    title: "مطابقة الآيات مع السور",
    description: "اختر السورة الصحيحة لكل آية.",
    icon: "◉"
  },
  {
    id: "surah",
    number: "02",
    title: "اختيار السور الصحيحة",
    description: "حدد السور التي تحتوي على مواضع التشابه.",
    icon: "▤"
  },
  {
    id: "difference",
    number: "03",
    title: "اكتشاف الفروق",
    description: "اكتشف الكلمات والعبارات المختلفة بين الآيات.",
    icon: "⇄"
  }
];

function TrainingModeSelector({ selectedMode, onSelect }) {
  return (
    <section className="training-mode-selector">
      <div className="question-section-heading">
        <h2>اختر نمط التدريب</h2>
        <p>حدد الطريقة التي تريد اختبار حفظك بها.</p>
      </div>

      <div className="training-mode-list">
        {modes.map((mode) => (
          <button
            key={mode.id}
            type="button"
            className={`training-mode-option ${
              selectedMode === mode.id ? "selected" : ""
            }`}
            onClick={() => onSelect(mode.id)}
          >
            <span className="mode-number">{mode.number}</span>

            <span className="mode-icon">{mode.icon}</span>

            <span className="mode-information">
              <strong>{mode.title}</strong>
              <small>{mode.description}</small>
            </span>

            <span className="mode-arrow">←</span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default TrainingModeSelector;
