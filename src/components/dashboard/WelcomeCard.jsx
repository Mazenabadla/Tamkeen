
import "./WelcomeCard.css";
import Button from "../common/Button";

function WelcomeCard({ onNavigate }) {
  return (
    <section className="welcome-card">
      <div className="welcome-content">
        <span className="welcome-label">رحلتك مع القرآن</span>

        <h2>أهلًا بك في تمكين</h2>

        <p>
          اجعل مراجعتك أكثر فاعلية، واختبر قدرتك على استحضار
          الآيات وتمييز مواضع التشابه.
        </p>

        <Button onClick={() => onNavigate("training")}>
          ابدأ التدريب
        </Button>
      </div>

      <div className="welcome-decoration" aria-hidden="true">
        <span>۞</span>
      </div>
    </section>
  );
}

export default WelcomeCard;
