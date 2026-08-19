export default function Home({ onNavigate }) {
  return (
    <div className="panel">
      <div className="panel-head">
        <div>
          <p className="panel-eyebrow">OVERVIEW</p>
          <h1 className="panel-title">Five activities, one portal</h1>
          <p className="panel-desc">
            Pick an activity below or use the tabs above. Every activity
            demonstrates useState, form events, conditional logic, and
            input validation.
          </p>
        </div>
      </div>

      <div className="home-grid">
        <button className="home-card" onClick={() => onNavigate("login")}>
          <span className="tab-num">01</span>
          <h3>Login Authentication</h3>
          <p>Validate a username and password, then show a logged-in state.</p>
        </button>

        <button className="home-card" onClick={() => onNavigate("grades")}>
          <span className="tab-num">02</span>
          <h3>Student Grade Evaluation</h3>
          <p>Turn a numeric score into a remark, from Excellent to Failed.</p>
        </button>

        <button className="home-card" onClick={() => onNavigate("password")}>
          <span className="tab-num">03</span>
          <h3>Password Strength Checker</h3>
          <p>Classify a password as Weak, Medium, or Strong by length.</p>
        </button>

        <button className="home-card" onClick={() => onNavigate("bill")}>
          <span className="tab-num">04</span>
          <h3>Electricity Bill Calculator</h3>
          <p>Compute a bill from kWh usage across four tiered rates.</p>
        </button>

        <button className="home-card" onClick={() => onNavigate("attendance")}>
          <span className="tab-num">05</span>
          <h3>Employee Attendance Checker</h3>
          <p>Classify a decimal time-in value as On Time, Late, or Very Late.</p>
        </button>
      </div>
    </div>
  );
}
