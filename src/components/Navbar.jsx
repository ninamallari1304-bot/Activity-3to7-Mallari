export default function Navbar({ current, onNavigate }) {
  return (
    <div className="tabbar-wrap">
      <div className="brand-row">
        <span className="brand">React Activity Portal</span>
        <span className="brand-sub">state · events · validation</span>
      </div>

      <div className="tabbar">
        <button
          className={`tab-btn ${current === "home" ? "active" : ""}`}
          onClick={() => onNavigate("home")}
        >
          Home
        </button>

        <button
          className={`tab-btn ${current === "login" ? "active" : ""}`}
          onClick={() => onNavigate("login")}
        >
          <span className="tab-num">01</span> Login
        </button>

        <button
          className={`tab-btn ${current === "grades" ? "active" : ""}`}
          onClick={() => onNavigate("grades")}
        >
          <span className="tab-num">02</span> Grade Eval.
        </button>

        <button
          className={`tab-btn ${current === "password" ? "active" : ""}`}
          onClick={() => onNavigate("password")}
        >
          <span className="tab-num">03</span> Password
        </button>

        <button
          className={`tab-btn ${current === "bill" ? "active" : ""}`}
          onClick={() => onNavigate("bill")}
        >
          <span className="tab-num">04</span> Electric Bill
        </button>

        <button
          className={`tab-btn ${current === "attendance" ? "active" : ""}`}
          onClick={() => onNavigate("attendance")}
        >
          <span className="tab-num">05</span> Attendance
        </button>
      </div>
    </div>
  );
}
