import { useState } from "react";

export default function GradeEvaluation() {
  const [name, setName] = useState("");
  const [score, setScore] = useState("");
  const [result, setResult] = useState(null); // { remark, type } | { error }

  const evaluate = (e) => {
    e.preventDefault();

    const numericScore = Number(score);

    if (score.trim() === "" || Number.isNaN(numericScore)) {
      setResult({ error: "Please enter a valid numeric score." });
      return;
    }

    if (numericScore < 0 || numericScore > 100) {
      setResult({ error: "Invalid score" });
      return;
    }

    let remark = "";
    let type = "neutral";
    let note = "";

    if (numericScore >= 90) {
      remark = "Excellent";
      type = "success";
      note = "Outstanding performance!";
    } else if (numericScore >= 85) {
      remark = "Very Good";
      type = "success";
      note = "Great work — keep it up!";
    } else if (numericScore >= 80) {
      remark = "Good";
      type = "success";
      note = "Solid result.";
    } else if (numericScore >= 75) {
      remark = "Passed";
      type = "warn";
      note = "You passed — room to grow.";
    } else {
      remark = "Failed";
      type = "danger";
      note = "Needs improvement — try again.";
    }

    setResult({ remark, type, note, name, score: numericScore });
  };

  const clear = () => {
    setName("");
    setScore("");
    setResult(null);
  };

  return (
    <div className="panel">
      <div className="panel-head">
        <div>
          <p className="panel-eyebrow">ACTIVITY 02</p>
          <h1 className="panel-title">Student Grade Evaluation</h1>
          <p className="panel-desc">
            Enter a name and a score from 0–100 to get a remark.
          </p>
        </div>
        <span className="panel-badge">02</span>
      </div>

      <form onSubmit={evaluate}>
        <div className="field">
          <label htmlFor="grade-name">Student Name</label>
          <input
            id="grade-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter student name"
          />
        </div>

        <div className={`field ${result?.error ? "field-error" : ""}`}>
          <label htmlFor="grade-score">Score</label>
          <input
            id="grade-score"
            type="number"
            value={score}
            onChange={(e) => setScore(e.target.value)}
            placeholder="Enter score (0-100)"
          />
          {result?.error && <p className="field-hint">{result.error}</p>}
        </div>

        <div className="btn-row">
          <button type="submit" className="btn btn-primary">Evaluate</button>
          <button type="button" className="btn btn-ghost" onClick={clear}>Clear</button>
        </div>
      </form>

      {result && !result.error && (
        <>
          <div className="result">
            <p className="result-label">RESULT</p>
            <dl className="result-grid">
              <div className="result-item">
                <dt>Student Name</dt>
                <dd>{result.name || "—"}</dd>
              </div>
              <div className="result-item">
                <dt>Score</dt>
                <dd>{result.score}</dd>
              </div>
            </dl>
          </div>

          <div className={`status-box ${result.type}`}>
            <p className="status-box-title">Remarks: {result.remark}</p>
            <p className="status-box-text">{result.note}</p>
          </div>
        </>
      )}
    </div>
  );
}
