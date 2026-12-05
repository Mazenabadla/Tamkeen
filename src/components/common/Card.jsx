
import "./Card.css";

function Card({ children, className = "" }) {
  return (
    <section className={`tamkeen-card ${className}`}>
      {children}
    </section>
  );
}

export default Card;
