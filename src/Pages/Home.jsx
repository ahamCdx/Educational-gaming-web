import { useContext } from "react";
import { GameContext } from "../context/GameContext";
import { useNavigate, Link } from "react-router-dom";

const Home = () => {
  const { resetGame } = useContext(GameContext);
  const navigate = useNavigate();

  const handleStart = () => {
    resetGame();
    navigate("/quiz");
  };

  return (
    <div className="home">
      <div className="home-card">
        <h1 className="title">🎮 Gamified Learning</h1>
        <p className="subtitle">
          Learn with fun quizzes, earn badges, and track your progress.
        </p>

        <div className="btn-group">
          <button onClick={handleStart} className="btn primary">
            Start Quiz
          </button>

          <Link to="/leaderboard" className="btn secondary">
            Leaderboard
          </Link>

          <Link to="/dashboard" className="btn secondary">
            Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;