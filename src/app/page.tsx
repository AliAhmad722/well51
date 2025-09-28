// src/app/game/page.tsx

"use client";

import { useEffect, useState } from "react";

type Position = { x: number; y: number };

export default function CoinGame() {
  const [player, setPlayer] = useState<Position>({ x: 5, y: 5 });
  const [coin, setCoin] = useState<Position>({ x: 8, y: 3 });
  const [score, setScore] = useState(0);

  // Move player with keyboard
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      setPlayer((prev) => {
        let newPos = { ...prev };
        if (e.key === "ArrowUp" && prev.y > 0) newPos.y -= 1;
        if (e.key === "ArrowDown" && prev.y < 9) newPos.y += 1;
        if (e.key === "ArrowLeft" && prev.x > 0) newPos.x -= 1;
        if (e.key === "ArrowRight" && prev.x < 9) newPos.x += 1;
        return newPos;
      });
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  // Check collision
  useEffect(() => {
    if (player.x === coin.x && player.y === coin.y) {
      setScore((s) => s + 1);
      setCoin({
        x: Math.floor(Math.random() * 10),
        y: Math.floor(Math.random() * 10),
      });
    }
  }, [player, coin]);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-black via-purple-900 to-indigo-900 text-white">
      <h1 className="text-4xl font-extrabold mb-6">🟡 Coin Collector</h1>
      <p className="mb-4">Score: <span className="font-bold">{score}</span></p>

      {/* Game Board */}
      <div className="grid grid-cols-10 grid-rows-10 gap-1 bg-gray-800 p-2 rounded-lg shadow-xl">
        {Array.from({ length: 10 }).map((_, row) =>
          Array.from({ length: 10 }).map((_, col) => {
            let isPlayer = player.x === col && player.y === row;
            let isCoin = coin.x === col && coin.y === row;
            return (
              <div
                key={`${row}-${col}`}
                className="w-8 h-8 flex items-center justify-center text-lg rounded bg-gray-700"
              >
                {isPlayer ? "🟦" : isCoin ? "🟡" : ""}
              </div>
            );
          })
        )}
      </div>

      {/* Footer */}
      <p className="mt-6 text-gray-400">Use Arrow Keys to move</p>
    </main>
  );
}
