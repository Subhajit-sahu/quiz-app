import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const ResultPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { section, score } = location.state || {};

  return (
    <div className="page-container">
      <h1>🎯 Quiz Completed!</h1>
      {section && (
        <>
          <h2>Section: <span style={{ color: "#1565c0" }}>{section}</span></h2>
          <h2>Your Score: <span style={{ color: "#2e7d32" }}>{score}</span></h2>
        </>
      )}
      <button
        className="primary"
        onClick={() => navigate("/quiz")}
        style={{ marginTop: "20px" }}
      >
        🔙 Back to Quiz
      </button>
    </div>
  );
};

export default ResultPage;
