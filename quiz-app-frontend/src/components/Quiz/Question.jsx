import React from "react";

const Question = ({ q, handleAnswer }) => {
  return (
    <div className="quiz-question">
      <h4>
        {q.question}
        <span className={`level-tag level-${q.level.toLowerCase()}`}>
          {q.level}
        </span>
      </h4>
      <div className="quiz-options">
        {q.options.map((opt, i) => (
          <button key={i} onClick={() => handleAnswer(q, opt)}>
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Question;
