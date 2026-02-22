import { createContext, useEffect, useState } from "react";

export const GameContext = createContext();

export const GameProvider = ({ children }) => {
  const [score, setScore] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [badges, setBadges] = useState([]);
  const [level, setLevel] = useState(1);
  const [dark, setDark] = useState(false);

  // load theme only
  useEffect(() => {
    const savedTheme = localStorage.getItem("dark");
    if (savedTheme) setDark(savedTheme === "true");
  }, []);

  // persist theme
  useEffect(() => {
    localStorage.setItem("dark", dark);
  }, [dark]);

  const resetGame = () => {
    setScore(0);
    setCurrentQuestion(0);
    setBadges([]);
    setLevel(1);
  };

  return (
    <GameContext.Provider
      value={{
        score,
        setScore,
        currentQuestion,
        setCurrentQuestion,
        badges,
        setBadges,
        level,
        setLevel,
        dark,
        setDark,
        resetGame,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

