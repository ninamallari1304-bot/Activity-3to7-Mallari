import { useState } from "react";

export default function ElectricityBill() {
  const [name, setName] = useState("");
  const [kwh, setKwh] = useState("");
  const [result, setResult] = useState(null);

  const calculate = (e) => {
    e.preventDefault();

    const consumption = Number(kwh);

    if (kwh.trim() === "" || Number.isNaN(consumption) || consumption < 0) {
      setResult({ error: "Please enter a valid consumption in kWh." });
      return;
    }

    let rate = 0;
    if (consumption <= 100) {
      rate = 10;
    } else if (consumption <= 200) {
      rate = 12;
    } else if (consumption <= 300) {
      rate = 15;
    } else {
      rate = 18;
    }

    const total = consumption * rate;
    const usageType = total >= 5000 ? "danger" : "success";
    const usageText = total >= 5000 ? "High Electricity Usage" : "Normal Electricity Usage";
    const usageNote = total >= 5000
      ? "Consider reducing your consumption."
      : "Usage is within the normal range.";

    setResult({
      name,
      consumption,
      rate,
      total,
      usageType,
      usageText,
      usageNote,
    });
  };

  const clear = () => {
    setName("");
    setKwh("");
    setResult(null);
  };

  return (
    <div className="panel">
      <div className="panel-head">
        <div>
          <p className="panel-eyebrow">ACTIVITY 04</p>
          <h1 className="panel-title">Electricity Bill Calculator</h1>
          <p className="panel-desc">
            Tiered rates: ₱10/kWh up to 100, ₱12 up to 200, ₱15 up to 300, ₱18 above.
          </p>
        </div>
        <span className="panel-badge">04</span>
      </div>

      <form onSubmit={calculate}>
        <div className="field">
          <label htmlFor="bill-name">Customer Name</label>
          <input
            id="bill-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter customer name"
          />
        </div>

        <div className={`field ${result?.error ? "field-error" : ""}`}>
          <label htmlFor="bill-kwh">Consumption (kWh)</label>
          <input
            id="bill-kwh"
            type="number"
            value={kwh}
            onChange={(e) => setKwh(e.target.value)}
            placeholder="Enter consumption in kWh"
          />
          {result?.error && <p className="field-hint">{result.error}</p>}
        </div>

        <div className="btn-row">
          <button type="submit" className="btn btn-primary">Calculate Bill</button>
          <button type="button" className="btn btn-ghost" onClick={clear}>Clear</button>
        </div>
      </form>

      {result && !result.error && (
        <>
          <div className="result">
            <p className="result-label">RESULT</p>
            <dl className="result-grid">
              <div className="result-item">
                <dt>Customer Name</dt>
                <dd>{result.name || "—"}</dd>
              </div>
              <div className="result-item">
                <dt>Consumption</dt>
                <dd>{result.consumption} kWh</dd>
              </div>
              <div className="result-item">
                <dt>Rate Applied</dt>
                <dd>₱{result.rate} / kWh</dd>
              </div>
              <div className="result-item">
                <dt>Total Bill</dt>
                <dd>₱{result.total.toLocaleString()}</dd>
              </div>
            </dl>
          </div>

          <div className={`status-box ${result.usageType}`}>
            <p className="status-box-title">{result.usageText}</p>
            <p className="status-box-text">{result.usageNote}</p>
          </div>
        </>
      )}
    </div>
  );
}
