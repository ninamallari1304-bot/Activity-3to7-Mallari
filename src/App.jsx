import { useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import GradeEvaluation from "./pages/GradeEvaluation.jsx";
import PasswordChecker from "./pages/PasswordChecker.jsx";
import ElectricityBill from "./pages/ElectricityBill.jsx";
import AttendanceChecker from "./pages/AttendanceChecker.jsx";

export default function App() {
  const [page, setPage] = useState("home");

  const renderPage = () => {
    if (page === "login") return <Login />;
    if (page === "grades") return <GradeEvaluation />;
    if (page === "password") return <PasswordChecker />;
    if (page === "bill") return <ElectricityBill />;
    if (page === "attendance") return <AttendanceChecker />;
    return <Home onNavigate={setPage} />;
  };

  return (
    <div className="app-shell">
      <Navbar current={page} onNavigate={setPage} />
      {renderPage()}
      <footer className="foot">REACT JS · PRACTICAL ASSESSMENT 2</footer>
    </div>
  );
}
