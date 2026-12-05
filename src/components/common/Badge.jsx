
import "./Badge.css";

function Badge({ children, variant = "default" }) {
  return (
    <span className={`tamkeen-badge ${variant}`}>
      {children}
    </span>
  );
}

export default Badge;
