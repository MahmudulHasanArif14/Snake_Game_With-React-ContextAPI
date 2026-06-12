import React from "react";
import { GameContext } from "../GameProvider";
import { useContext } from "react";

const ProfileCard = () => {


  const highScore = localStorage.getItem("highScore") || 0;
  const { score, setScore, time } = useContext(GameContext);
  console.log("Score updated:", score);

  return (
    <div className=" h-fit w-1/4 border-r-2 border-r-amber-50 p-5">
      <div className="w-full max-w-sm p-6 rounded-2xl bg-[#0a0f1c] border border-cyan-500/30 shadow-[0_0_25px_rgba(34,211,238,0.15)] ">
        {/* Glow ring avatar */}
        <div className="flex justify-center">
          <div className="w-36 h-36 rounded-full p-0.75 bg-linear-to-r from-cyan-400 via-purple-500 to-pink-500 shadow-[0_0_20px_rgba(34,211,238,0.4)]">
            <div className="w-full h-full rounded-full overflow-hidden">
              <img
                src="https://i.pravatar.cc/200"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Name */}
        <div className="text-center mt-5">
          <h2 className="text-2xl font-bold text-cyan-300 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]">
            John Doe
          </h2>

          <p className="text-purple-400 text-sm mt-1">★ Elite Player ★</p>
        </div>

        {/* Stats */}
        <div className="mt-8 space-y-4">
          <div
            className="flex justify-between items-center p-4 rounded-xl 
                        bg-[#111827] border border-cyan-500/20 
                        shadow-[0_0_10px_rgba(34,211,238,0.15)]"
          >
            <span className="text-gray-300">Current Score</span>
            <span className="text-cyan-300 font-bold text-lg">{score}</span>
          </div>

          <div
            className="flex justify-between items-center p-4 rounded-xl 
                        bg-[#111827] border border-purple-500/20 
                        shadow-[0_0_10px_rgba(168,85,247,0.15)]"
          >
            <span className="text-gray-300">High Score</span>
            <span className="text-purple-300 font-bold text-lg">{highScore}</span>
          </div>

          <div
            className="flex justify-between items-center p-4 rounded-xl 
                        bg-[#111827] border border-pink-500/20 
                        shadow-[0_0_10px_rgba(236,72,153,0.15)]"
          >
            <span className="text-gray-300">Time Played</span>
            <span className="text-pink-300 font-bold text-lg">{time}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
