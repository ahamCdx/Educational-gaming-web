import { useContext, useEffect } from "react";
import confetti from "canvas-confetti";
import { GameContext } from "../context/GameContext";
import { useNavigate } from "react-router-dom";

const ResultPage = () => {
  const { score, resetGame, setBadges } = useContext(GameContext);
  const navigate = useNavigate();

  useEffect(() => {
    confetti({ particleCount: 150, spread: 70 });
  }, []);

  const getBadge = () => {
    if (score >= 80) return { label: "Gold", icon: "🏆" };
    if (score >= 50) return { label: "Silver", icon: "🥈" };
    return { label: "Bronze", icon: "🥉" };
  };

  const badge = getBadge();

  const handlePlayAgain = () => {
    setBadges([badge.label]);
    resetGame();
    navigate("/quiz");
  };

  return (
    <div className="result">
      <div className="result-card">
        <h1 className="title">🎉 Quiz Completed</h1>

        <p className="score">Your Score: {score}</p>

        <div className="badge">
          <span className="badge-icon">{badge.icon}</span>
          <span className="badge-text">{badge.label} Badge</span>
        </div>

        <div className="btn-group">
          <button onClick={handlePlayAgain} className="btn primary">
            Play Again
          </button>

          <button onClick={() => navigate("/")} className="btn secondary">
            Go Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultPage;