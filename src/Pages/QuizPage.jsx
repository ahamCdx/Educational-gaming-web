import { useContext, useEffect, useState } from "react";
import { GameContext } from "../context/GameContext";
import { questions } from "../data/questions";
import { useNavigate } from "react-router-dom";

const QuizPage = () => {
  const { currentQuestion, setCurrentQuestion, score, setScore } =
    useContext(GameContext);

  const [timeLeft, setTimeLeft] = useState(15);
  const navigate = useNavigate();

  const questionData = questions[currentQuestion];

  useEffect(() => {
    if (timeLeft === 0) {
      handleAnswer(null);
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft]);

  const handleAnswer = (option) => {
    if (option === questionData.answer) {
      setScore(score + 10);
    }

    const next = currentQuestion + 1;

    if (next < questions.length) {
      setCurrentQuestion(next);
      setTimeLeft(15);
    } else {
      navigate("/result");
    }
  };

  return (
    <div className="quiz">
      <div className="quiz-card">
        <div className="quiz-header">
          <h2>
            Question {currentQuestion + 1} / {questions.length}
          </h2>
          <div className="timer">⏳Timer: {timeLeft}s Left</div>
        </div>

        <p className="question">{questionData.question}</p>

        <div className="options">
          {questionData.options.map((opt, i) => (
            <button key={i} onClick={() => handleAnswer(opt)}>
              {opt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuizPage;