import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleStartQuiz = () => {
    if (!token) {
      alert("Please login first to start the quiz!");
      navigate("/login");
    } else {
      navigate("/quiz");
    }
  };

  return (
    <div className="page-container">
      <h1>Welcome to Quiz App</h1>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        {!token && <Link to="/login">
          <button className="primary">Login</button>
        </Link>}
        {!token && <Link to="/signup">
          <button className="primary">Signup</button>
        </Link>}

        {/* Controlled Start Quiz Button */}
        <button onClick={handleStartQuiz} className="section-button">
          Start Quiz
        </button>
      </div>
    </div>
  );
};

export default Home;
