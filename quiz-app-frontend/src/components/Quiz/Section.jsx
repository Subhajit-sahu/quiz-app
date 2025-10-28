import React, { useState } from "react";
import Question from "./Question";
import Timer from "./Timer";

const Section = ({ sectionName, questions, onSectionComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);

  const handleAnswer = (q, selected) => {
    if (q.answer === selected) setScore(prev => prev + 1);

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      onSectionComplete(sectionName, score + (q.answer === selected ? 1 : 0));
    }
  };

  const handleTimeUp = () => {
    alert(`Time's up for ${sectionName}! You scored ${score}`);
    onSectionComplete(sectionName, score);
  };

  return (
    <div className="page-container">
      <h2>{sectionName} Section</h2>
      <Timer initialTime={120} onTimeUp={handleTimeUp} />
      <Question
        q={questions[currentIndex]}
        handleAnswer={handleAnswer}
      />
    </div>
  );
};

export default Section;
