import { useState } from "react";

const VALID_USERNAME = "admin";
const VALID_PASSWORD = "password123";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState(null); // { type, text }
  const [loggedIn, setLoggedIn] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    if (username.trim() === "" || password.trim() === "") {
      setMessage({
        type: "danger",
        title: "Missing Information",
        text: "Please enter username and password.",
      });
      return;
    }

    if (username === VALID_USERNAME && password === VALID_PASSWORD) {
      setMessage({
        type: "success",
        title: "Login Successful",
        text: `Welcome back, ${username}!`,
      });
      setLoggedIn(true);
    } else {
      setMessage({
        type: "danger",
        title: "Login Failed",
        text: "Invalid username or password.",
      });
    }
  };

  const handleLogout = () => {
    setLoggedIn(false);
    setUsername("");
    setPassword("");
    setMessage(null);
  };

  return (
    <div className="panel">
      <div className="panel-head">
        <div>
          <p className="panel-eyebrow">ACTIVITY 01</p>
          <h1 className="panel-title">Login Authentication</h1>
          <p className="panel-desc">
            Try username <strong>admin</strong> / password{" "}
            <strong>password123</strong>.
          </p>
        </div>
        <span className="panel-badge">01</span>
      </div>

      {!loggedIn ? (
        <form onSubmit={handleLogin}>
          <div className="field">
            <label htmlFor="login-username">Username</label>
            <input
              id="login-username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
            />
          </div>

          <div className="field">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
            />
          </div>

          <div className="btn-row">
            <button type="submit" className="btn btn-primary">Login</button>
          </div>

          {message && (
            <div className={`status-box ${message.type}`}>
              <p className="status-box-title">{message.title}</p>
              <p className="status-box-text">{message.text}</p>
            </div>
          )}
        </form>
      ) : (
        <div>
          {message && (
            <div className={`status-box ${message.type}`}>
              <p className="status-box-title">{message.title}</p>
              <p className="status-box-text">{message.text}</p>
            </div>
          )}
          <div className="btn-row">
            <button className="btn btn-ghost" onClick={handleLogout}>Logout</button>
          </div>
        </div>
      )}
    </div>
  );
}
