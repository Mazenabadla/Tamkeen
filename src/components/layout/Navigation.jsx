
import "./Navigation.css";

const navigationItems = [
  { id: "dashboard", label: "الرئيسية", icon: "⌂" },
  { id: "training", label: "التدريب", icon: "✎" },
  { id: "recitation", label: "الحفظ والتلاوة", icon: "◉" },
  { id: "mushaf", label: "المصحف", icon: "▤" },
  { id: "statistics", label: "الإحصائيات", icon: "▥" },
  { id: "history", label: "سجل الجلسات", icon: "◷" },
  { id: "settings", label: "الإعدادات", icon: "⚙" }
];

function Navigation({ activePage, onNavigate }) {
  return (
    <nav className="tamkeen-navigation">
      <div className="navigation-title">
        القائمة الرئيسية
      </div>

      <div className="navigation-items">
        {navigationItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`navigation-item ${
              activePage === item.id ? "active" : ""
            }`}
            onClick={() => onNavigate(item.id)}
          >
            <span className="navigation-icon">
              {item.icon}
            </span>

            <span>{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}

export default Navigation;
