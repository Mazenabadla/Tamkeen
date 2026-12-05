
import "./Header.css";

function Header() {
  return (
    <header className="tamkeen-header">
      <div className="header-brand">
        <div className="brand-logo">ت</div>

        <div className="brand-text">
          <h1>تمكين</h1>
          <span>رفيقك في حفظ القرآن الكريم</span>
        </div>
      </div>

      <div className="header-user">
        <span className="user-avatar">م</span>
        <span className="user-name">المستخدم</span>
      </div>
    </header>
  );
}

export default Header;
