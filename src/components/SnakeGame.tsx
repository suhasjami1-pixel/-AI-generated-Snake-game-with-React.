/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GRID_SIZE, INITIAL_SNAKE, INITIAL_DIRECTION, GAME_SPEED } from '../constants';
import { Point, Direction } from '../types';

interface SnakeGameProps {
  onScoreChange: (score: number) => void;
  accentColor: string;
}

export default function SnakeGame({ onScoreChange, accentColor }: SnakeGameProps) {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);

  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some((segment) => segment.x === newFood!.x && segment.y === newFood!.y);
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const moveSnake = useCallback(() => {
    if (gameOver || isPaused) return;

    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      // Check walls
      if (
        newHead.x < 0 ||
        newHead.x >= GRID_SIZE ||
        newHead.y < 0 ||
        newHead.y >= GRID_SIZE
      ) {
        setGameOver(true);
        return prevSnake;
      }

      // Check self collision
      if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food
      if (newHead.x === food.x && newHead.y === food.y) {
        const newScore = score + 10;
        setScore(newScore);
        onScoreChange(newScore);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, gameOver, isPaused, score, generateFood, onScoreChange]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        case ' ': setIsPaused((p) => !p); break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (!gameOver && !isPaused) {
      gameLoopRef.current = setInterval(moveSnake, GAME_SPEED);
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake, gameOver, isPaused]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood(generateFood(INITIAL_SNAKE));
    setGameOver(false);
    setScore(0);
    onScoreChange(0);
    setIsPaused(false);
  };

  return (
    <div className="relative flex flex-col items-center">
      <div 
        className="relative grid bg-black/80 backdrop-blur-sm p-1 rounded-lg border-2"
        style={{ 
          borderColor: accentColor,
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`,
          width: 'min(80vw, 400px)',
          height: 'min(80vw, 400px)',
          boxShadow: `0 0 20px ${accentColor}44`
        }}
      >
        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
          const x = i % GRID_SIZE;
          const y = Math.floor(i / GRID_SIZE);
          const isSnakeHead = x === snake[0].x && y === snake[0].y;
          const isSnakeBody = snake.slice(1).some((s) => s.x === x && s.y === y);
          const isFood = x === food.x && y === food.y;

          return (
            <div
              key={i}
              className={`w-full h-full rounded-sm transition-colors duration-200 ${
                isSnakeHead 
                  ? 'scale-110' 
                  : isSnakeBody 
                    ? '' 
                    : ''
              }`}
              style={{
                backgroundColor: isSnakeHead 
                  ? accentColor 
                  : isSnakeBody 
                    ? `${accentColor}88` 
                    : isFood 
                      ? '#fff' 
                      : 'transparent',
                boxShadow: isSnakeHead 
                  ? `0 0 8px ${accentColor}` 
                  : isSnakeBody 
                    ? `0 0 4px ${accentColor}44` 
                    : isFood 
                      ? '0 0 8px #fff' 
                      : 'none'
              }}
            />
          );
        })}

        <AnimatePresence>
          {(gameOver || isPaused) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/60 backdrop-blur-md rounded-lg"
            >
              {gameOver ? (
                <div className="text-center p-6">
                  <h2 className="text-4xl font-bold mb-4 text-white uppercase tracking-widest">Game Over</h2>
                  <p className="text-xl mb-6 font-mono" style={{ color: accentColor }}>Score: {score}</p>
                  <button
                    onClick={resetGame}
                    className="px-6 py-2 rounded-full border-2 text-white font-bold transition-all hover:scale-105 active:scale-95"
                    style={{ borderColor: accentColor, backgroundColor: `${accentColor}33` }}
                  >
                    Play Again
                  </button>
                </div>
              ) : (
                <div className="text-center p-6">
                  <h2 className="text-4xl font-bold mb-4 text-white uppercase tracking-widest">Paused</h2>
                  <p className="text-gray-400 mb-6 font-mono">Press Space or Button to Start</p>
                  <button
                    onClick={() => setIsPaused(false)}
                    className="px-6 py-2 rounded-full border-2 text-white font-bold transition-all hover:scale-105 active:scale-95"
                    style={{ borderColor: accentColor, backgroundColor: `${accentColor}33` }}
                  >
                    Resume
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-4 flex gap-4">
        <div className="text-sm font-mono text-gray-500 uppercase tracking-tighter">
          Controls: Arrow Keys to move, Space to pause
        </div>
      </div>
    </div>
  );
}
