import React from 'react';
import { useSnakeGame } from '../hooks/useSnakeGame';
import { Trophy, RotateCcw } from 'lucide-react';

export function SnakeGame() {
  const { snake, food, isGameOver, isPaused, score, gridSize, resetGame } = useSnakeGame();

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-2xl mx-auto p-6 bg-gray-900/50 backdrop-blur-md rounded-2xl border border-cyan-500/30 shadow-[0_0_30px_rgba(6,182,212,0.15)]">
      {/* Header */}
      <div className="flex items-center justify-between w-full mb-6 px-4">
        <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 uppercase tracking-widest drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">
          Cyber Snake
        </h2>
        <div className="flex items-center gap-3 bg-black/40 px-4 py-2 rounded-lg border border-cyan-500/20">
          <Trophy className="w-5 h-5 text-yellow-400 drop-shadow-[0_0_5px_rgba(250,204,21,0.8)]" />
          <span className="text-xl font-mono text-cyan-50 font-bold">{score.toString().padStart(4, '0')}</span>
        </div>
      </div>

      {/* Game Board */}
      <div className="relative group">
        <div 
          className="grid bg-black/80 border-2 border-cyan-500/50 rounded-xl overflow-hidden shadow-[0_0_20px_rgba(6,182,212,0.3)]"
          style={{
            gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`,
            width: 'min(80vw, 400px)',
            height: 'min(80vw, 400px)',
          }}
        >
          {Array.from({ length: gridSize * gridSize }).map((_, i) => {
            const x = i % gridSize;
            const y = Math.floor(i / gridSize);
            
            const isSnakeHead = snake[0].x === x && snake[0].y === y;
            const isSnakeBody = snake.some((segment, index) => index !== 0 && segment.x === x && segment.y === y);
            const isFood = food.x === x && food.y === y;

            return (
              <div
                key={i}
                className={`w-full h-full border-[0.5px] border-cyan-900/20 ${
                  isSnakeHead
                    ? 'bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)] rounded-sm z-10'
                    : isSnakeBody
                    ? 'bg-cyan-500/80 shadow-[0_0_5px_rgba(6,182,212,0.5)] rounded-sm'
                    : isFood
                    ? 'bg-pink-500 shadow-[0_0_15px_rgba(236,72,153,0.9)] rounded-full animate-pulse scale-75'
                    : 'bg-transparent'
                }`}
              />
            );
          })}
        </div>

        {/* Overlays */}
        {isGameOver && (
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center rounded-xl border border-red-500/50 shadow-[inset_0_0_50px_rgba(239,68,68,0.2)]">
            <h3 className="text-4xl font-black text-red-500 mb-2 uppercase tracking-widest drop-shadow-[0_0_10px_rgba(239,68,68,0.8)]">System Failure</h3>
            <p className="text-cyan-100 mb-6 font-mono">Final Score: {score}</p>
            <button
              onClick={resetGame}
              className="flex items-center gap-2 px-6 py-3 bg-red-500/20 hover:bg-red-500/40 text-red-400 border border-red-500/50 rounded-lg transition-all hover:shadow-[0_0_20px_rgba(239,68,68,0.4)] uppercase tracking-wider font-bold"
            >
              <RotateCcw className="w-5 h-5" />
              Reboot
            </button>
          </div>
        )}

        {isPaused && !isGameOver && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center rounded-xl">
            <h3 className="text-3xl font-bold text-cyan-400 mb-4 uppercase tracking-widest drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]">Paused</h3>
            <p className="text-cyan-100/70 font-mono text-sm">Press SPACE to resume</p>
          </div>
        )}
      </div>

      {/* Controls Hint */}
      <div className="mt-6 text-center text-cyan-500/60 font-mono text-sm flex gap-4">
        <span>[W A S D] or [ARROWS] to move</span>
        <span>[SPACE] to pause</span>
      </div>
    </div>
  );
}
