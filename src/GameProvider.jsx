import { useState } from "react";
import { createContext } from "react";

 export  const GameContext = createContext(null);



 const GameProvider = ({ children }) => {


  const [score, setScore] = useState(0);
  const [time, setTime] = useState(0);
  const [highScore, setHighScore] = useState(
    Number(localStorage.getItem("highScore") || 0),
  );

  return (
    <GameContext.Provider
      value={{
        score,
        setScore,
        time,
        setTime,
        highScore,
        setHighScore,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export default GameProvider;
