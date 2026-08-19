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
    weak: { label: "Weak", type: "danger", note: "Create a stronger password." },
    medium: { label: "Medium", type: "warn", note: "Create a stronger password." },
    strong: { label: "Strong", type: "success", note: "You can use this password." },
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
            placeholder="Enter password"
          />
          {result?.error && <p className="field-hint">{result.error}</p>}
          {!result?.error && (
            <p className="field-count">Character count: {password.length}</p>
          )}
        </div>

        <div className="btn-row">
          <button type="submit" className="btn btn-primary">Check Password</button>
          <button type="button" className="btn btn-ghost" onClick={clear}>Clear</button>
        </div>
      </form>

      {result && !result.error && (
        <div className={`status-box ${labels[result.level].type}`}>
          <p className="status-box-title">Password Status: {labels[result.level].label}</p>
          <p className="status-box-text">{labels[result.level].note}</p>
        </div>
      )}
    </div>
  );
}
