import { useState } from "react";

export default function PasswordChecker() {
  const [password, setPassword] = useState("");
  const [result, setResult] = useState(null); // { level, error }

  const check = (e) => {
    e.preventDefault();

    if (password.trim() === "") {
      setResult({ error: "Please enter a password." });
      return;
    }

    let level = "";
    if (password.length < 6) {
      level = "weak";
    } else if (password.length <= 9) {
      level = "medium";
    } else {
      level = "strong";
    }

    setResult({ level });
  };

  const clear = () => {
    setPassword("");
    setResult(null);
  };

  const labels = {
    weak: { text: "Weak Password", type: "danger" },
    medium: { text: "Medium Password", type: "warn" },
    strong: { text: "Strong Password", type: "success" },
  };

  return (
    <div className="panel">
      <div className="panel-head">
        <div>
          <p className="panel-eyebrow">ACTIVITY 03</p>
          <h1 className="panel-title">Password Strength Checker</h1>
          <p className="panel-desc">
            Classified by length: under 6 is Weak, 6–9 is Medium, 10+ is Strong.
          </p>
        </div>
        <span className="panel-badge">03</span>
      </div>

      <form onSubmit={check}>
        <div className={`field ${result?.error ? "field-error" : ""}`}>
          <label htmlFor="pw-input">Password</label>
          <input
            id="pw-input"
            type="text"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Type a password"
          />
          {result?.error && <p className="field-hint">{result.error}</p>}
        </div>

        <div className="btn-row">
          <button type="submit" className="btn btn-primary">Check Password</button>
          <button type="button" className="btn btn-ghost" onClick={clear}>Clear</button>
        </div>
      </form>

      {result && !result.error && (
        <div className="result">
          <p className="result-label">RESULT</p>
          <span className={`status-pill ${labels[result.level].type}`}>
            {labels[result.level].text}
          </span>

          <div className="strength-meter">
            <div className={`strength-bar ${result.level === "weak" || result.level === "medium" || result.level === "strong" ? "on weak" : ""}`}></div>
            <div className={`strength-bar ${result.level === "medium" || result.level === "strong" ? "on medium" : ""}`}></div>
            <div className={`strength-bar ${result.level === "strong" ? "on strong" : ""}`}></div>
          </div>

          <p className="followup">
            {result.level === "strong"
              ? "Status: Strong – You can use this password."
              : "Status: Weak – Create a stronger password."}
          </p>
        </div>
      )}
    </div>
  );
}
