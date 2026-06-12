  import React, { useEffect, useRef, useState, useContext } from "react";
  import { GameContext } from "../GameProvider.jsx";
  import foodEaten from "../assets/eat.wav";

  const CELL_SIZE = 40;

  const GameBoard = () => {
    const boardRef = useRef(null);
    const eatSound = useRef(null);

    useEffect(() => {
      eatSound.current = new Audio(foodEaten);
    }, []);

    const { score, setScore, time, setTime } = useContext(GameContext);

    const [grid, setGrid] = useState({ rows: 0, cols: 0 });
    const [direction, setDirection] = useState("right");

    const [snakePosition, setSnakePosition] = useState([
      { x: 5, y: 5 },
      { x: 5, y: 4 },
    ]);

    const [food, setFood] = useState({ x: 8, y: 8 });
    const [gameOver, setGameOver] = useState(false);
    const [showPopup, setShowPopup] = useState(false);

    // ================= GRID =================
    useEffect(() => {
      const calculateGrid = () => {
        if (!boardRef.current) return;

        const width = boardRef.current.clientWidth;
        const height = boardRef.current.clientHeight;

        setGrid({
          cols: Math.floor(width / CELL_SIZE),
          rows: Math.floor(height / CELL_SIZE),
        });
      };

      calculateGrid();
      window.addEventListener("resize", calculateGrid);

      return () => window.removeEventListener("resize", calculateGrid);
    }, []);

    // ================= KEYBOARD =================
    useEffect(() => {
      const handleKeyDown = (e) => {
        setDirection((prev) => {
          if (e.key === "ArrowRight" && prev !== "left") return "right";
          if (e.key === "ArrowLeft" && prev !== "right") return "left";
          if (e.key === "ArrowUp" && prev !== "down") return "up";
          if (e.key === "ArrowDown" && prev !== "up") return "down";
          return prev;
        });
      };

      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    // ================= TIMER =================
    useEffect(() => {
      if (gameOver) return;

      const timer = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);

      return () => clearInterval(timer);
    }, [gameOver]);

    // ================= HIGH SCORE =================
    const updateHighScore = (finalScore) => {
      const highScore = Number(localStorage.getItem("highScore") || 0);
      if (finalScore > highScore) {
        localStorage.setItem("highScore", finalScore);
      }
    };

    // ================= GAME OVER =================
    const endGame = (finalScore) => {
      setGameOver(true);
      setShowPopup(true);
      updateHighScore(finalScore);
    };

    // ================= GAME LOOP =================
    useEffect(() => {
      if (gameOver || grid.rows === 0 || grid.cols === 0) return;

      const interval = setInterval(() => {
        setSnakePosition((prevSnake) => {
          const head = prevSnake[0];

          let newHead = { ...head };

          if (direction === "right") newHead.y += 1;
          if (direction === "left") newHead.y -= 1;
          if (direction === "up") newHead.x -= 1;
          if (direction === "down") newHead.x += 1;

          // WALL COLLISION
          if (
            newHead.x < 0 ||
            newHead.y < 0 ||
            newHead.x >= grid.rows ||
            newHead.y >= grid.cols
          ) {
            endGame(score);
            return prevSnake;
          }

          // SELF COLLISION
          const hitSelf = prevSnake
            .slice(0, -1)
            .some((p) => p.x === newHead.x && p.y === newHead.y);

          if (hitSelf) {
            endGame(score);
            return prevSnake;
          }

          let newSnake = [newHead, ...prevSnake];

          // FOOD EATEN
          if (newHead.x === food.x && newHead.y === food.y) {

          if (eatSound.current) {
            eatSound.current.currentTime = 0;
            eatSound.current.play();
          }


            setScore((prev) => {
              const newScore = prev + 10;
              return newScore;
            });

            // generate new food
            let nextFood;
            do {
              nextFood = {
                x: Math.floor(Math.random() * grid.rows),
                y: Math.floor(Math.random() * grid.cols),
              };
            } while (
              newSnake.some((s) => s.x === nextFood.x && s.y === nextFood.y)
            );

            setFood(nextFood);
          } else {
            newSnake.pop();
          }

          return newSnake;
        });
      }, 200);

      return () => clearInterval(interval);
    }, [direction, food, grid, gameOver]); 

    // ================= RENDER =================
    return (
      <div className="w-3/4 h-full flex items-center justify-center relative">
        <div
          ref={boardRef}
          className="w-3/4 h-3/4 bg-[#0a0f1c] border border-cyan-500/30 shadow-[0_0_25px_rgba(34,211,238,0.15)] grid"
          style={{
            gridTemplateColumns: `repeat(${grid.cols},1fr)`,
            gridTemplateRows: `repeat(${grid.rows},1fr)`,
          }}
        >
          {Array.from({ length: grid.rows * grid.cols }).map((_, index) => {
            const row = Math.floor(index / grid.cols);
            const col = index % grid.cols;

            const isSnake = snakePosition.some((s) => s.x === row && s.y === col);

            const isFood = food.x === row && food.y === col;

            return (
              <div
                key={index}
                className={`border border-slate-800 ${
                  isSnake ? "bg-red-500" : ""
                } ${isFood ? "bg-green-400" : ""}`}
              />
            );
          })}
        </div>

        {/* GAME OVER */}
        {showPopup && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/70">
            <div className="bg-[#111827] p-8 rounded-xl text-white">
              <h2 className="text-3xl font-bold">Game Over</h2>
              <p>Score: {score}</p>
              <button
                onClick={() => window.location.reload()}
                className="mt-4 px-4 py-2 bg-red-500"
              >
                Restart
              </button>
            </div>
          </div>
        )}
      </div>
    );
  };

  export default GameBoard;
