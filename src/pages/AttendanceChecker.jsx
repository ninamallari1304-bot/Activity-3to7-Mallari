import { useState } from "react";

// Time In is a decimal hour value, e.g. 8.5 = 8:30 AM.
// On Time: <= 8.0   Late: > 8.0 and <= 8.5   Very Late: > 8.5

export default function AttendanceChecker() {
  const [name, setName] = useState("");
  const [timeIn, setTimeIn] = useState("");
  const [result, setResult] = useState(null);

  const check = (e) => {
    e.preventDefault();

    const value = Number(timeIn);

    if (timeIn.trim() === "" || Number.isNaN(value) || value < 0 || value > 24) {
      setResult({ error: "Please enter a valid time (e.g. 8.5 for 8:30 AM)." });
      return;
    }

    let status = "";
    let type = "";
    let followup = "";

    if (value <= 8) {
      status = "On Time";
      type = "success";
      followup = "Good job!";
    } else if (value <= 8.5) {
      status = "Late";
      type = "warn";
      followup = "Please be on time tomorrow.";
    } else {
      status = "Very Late";
      type = "danger";
      followup = "Report to your supervisor.";
    }

    setResult({ name, timeIn: value, status, type, followup });
  };

  const reset = () => {
    setName("");
    setTimeIn("");
    setResult(null);
  };

  return (
    <div className="panel">
      <div className="panel-head">
        <div>
          <p className="panel-eyebrow">ACTIVITY 05</p>
          <h1 className="panel-title">Employee Attendance Checker</h1>
          <p className="panel-desc">
            Enter time-in as a decimal hour (8.5 = 8:30 AM). On Time ≤ 8.0,
            Late up to 8.5, Very Late beyond that.
          </p>
        </div>
        <span className="panel-badge">05</span>
      </div>

      <form onSubmit={check}>
        <div className="field">
          <label htmlFor="att-name">Employee Name</label>
          <input
            id="att-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter employee name"
          />
        </div>

        <div className={`field ${result?.error ? "field-error" : ""}`}>
          <label htmlFor="att-time">Time In</label>
          <input
            id="att-time"
            type="number"
            step="0.1"
            value={timeIn}
            onChange={(e) => setTimeIn(e.target.value)}
            placeholder="e.g. 8.5 = 8:30 AM"
          />
          {result?.error && <p className="field-hint">{result.error}</p>}
        </div>

        <div className="btn-row">
          <button type="submit" className="btn btn-primary">Check Attendance</button>
          <button type="button" className="btn btn-ghost" onClick={reset}>Reset</button>
        </div>
      </form>

      {result && !result.error && (
        <>
          <div className="result">
            <p className="result-label">RESULT</p>
            <dl className="result-grid">
              <div className="result-item">
                <dt>Employee Name</dt>
                <dd>{result.name || "—"}</dd>
              </div>
              <div className="result-item">
                <dt>Time In</dt>
                <dd>{result.timeIn}</dd>
              </div>
            </dl>
          </div>

          <div className={`status-box ${result.type}`}>
            <p className="status-box-title">Attendance Status: {result.status}</p>
            <p className="status-box-text">{result.followup}</p>
          </div>
        </>
      )}
    </div>
  );
}
