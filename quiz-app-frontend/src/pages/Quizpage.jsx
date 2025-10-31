import React, { useEffect, useState } from "react";
import { questions } from "../data/questions";
import Section from "../components/Quiz/Section";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const QuizPage = () => {
  const [currentSection, setCurrentSection] = useState(null);
  const [shuffledQuestions, setShuffledQuestions] = useState({});
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  // 🔀 Fisher–Yates shuffle algorithm
  const shuffleArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  // 🔁 Shuffle all categories when quiz page loads
  useEffect(() => {
    const randomized = {};
    Object.keys(questions).forEach((category) => {
      randomized[category] = shuffleArray(questions[category]);
    });
    setShuffledQuestions(randomized);
  }, []);

  const handleSectionComplete = async (section, score) => {
    setCurrentSection(null);

    try {
      await axios.post(
        "https://backend-x1z7.onrender.com/api/history",
        { section, score },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log("History saved successfully");

      // Redirect to ResultPage with score details
      navigate("/result", { state: { section, score } });
    } catch (err) {
      console.error("Failed to save history", err);
    }
  };

  if (currentSection) {
    return (
      <Section
        sectionName={currentSection}
        questions={shuffledQuestions[currentSection]}
        onSectionComplete={handleSectionComplete}
      />
    );
  }

  return (
    <div className="page-container">
      <h1>Select a Section</h1>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
        {Object.keys(shuffledQuestions).map((sec, i) => (
          <div
            key={i}
            onClick={() => setCurrentSection(sec)}
            style={{
              background: "linear-gradient(135deg, #42a5f5, #1e88e5)",
              color: "#fff",
              borderRadius: "12px",
              padding: "30px",
              margin: "15px",
              cursor: "pointer",
              boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
              width: "200px",
              textAlign: "center",
              transition: "transform 0.3s ease",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.05)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "scale(1)")
            }
          >
            <h2>{sec}</h2>
            <p>{shuffledQuestions[sec]?.length || 0} Questions</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuizPage;
