import { useState, useEffect, useCallback, useRef } from 'react';
import { Trophy, RotateCcw, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const GRID_SIZE = 20;

type Point = { x: number; y: number };
type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>('RIGHT');
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  const [speed, setSpeed] = useState(150);

  const gameLoopRef = useRef<number | null>(null);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // Don't spawn food on snake
      const onSnake = currentSnake.some(p => p.x === newFood.x && p.y === newFood.y);
      if (!onSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood(generateFood([{ x: 10, y: 10 }]));
    setDirection('RIGHT');
    setIsGameOver(false);
    setScore(0);
    setIsPaused(false);
    setSpeed(150);
  };

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake((prev) => {
      const head = prev[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      // Wall collision
      if (
        newHead.x < 0 || newHead.x >= GRID_SIZE ||
        newHead.y < 0 || newHead.y >= GRID_SIZE
      ) {
        setIsGameOver(true);
        return prev;
      }

      // Self collision
      if (prev.some(p => p.x === newHead.x && p.y === newHead.y)) {
        setIsGameOver(true);
        return prev;
      }

      const newSnake = [newHead, ...prev];

      // Eat food
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(curr => curr + 10);
        setFood(generateFood(newSnake));
        // Gradually increase speed
        setSpeed(curr => Math.max(curr - 2, 60));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, generateFood]);

  useEffect(() => {
    if (!isPaused && !isGameOver) {
      gameLoopRef.current = window.setInterval(moveSnake, speed);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake, isPaused, isGameOver, speed]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        case ' ': setIsPaused(p => !p); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (score > highScore) setHighScore(score);
  }, [score, highScore]);

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-2xl relative">
      {/* Score HUD Overlay */}
      <div className="absolute -top-12 left-1/2 -translate-x-1/2 px-6 py-2 bg-black border border-neon-cyan/40 rounded-full flex gap-8 items-center z-20 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
        <div className="flex flex-col items-center">
          <span className="text-[9px] uppercase text-neon-cyan font-bold tracking-widest">Score</span>
          <span className="text-xl font-black leading-none tracking-wider font-mono">{score.toString().padStart(6, '0')}</span>
        </div>
        <div className="w-px h-6 bg-neutral-800"></div>
        <div className="flex flex-col items-center">
          <span className="text-[9px] uppercase text-neon-pink font-bold tracking-widest">High</span>
          <span className="text-xl font-black leading-none tracking-wider font-mono">{highScore.toString().padStart(6, '0')}</span>
        </div>
      </div>

      {/* Game Board Container */}
      <div className="relative aspect-square w-full max-w-[500px] bg-[#0a0a0a] rounded-lg border-2 border-neon-cyan/10 shadow-[0_0_40px_rgba(0,0,0,0.8)] overflow-hidden">
        {/* Grid Background */}
        <div className="absolute inset-0 grid grid-cols-20 grid-rows-20 opacity-5 pointer-events-none">
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => (
            <div key={i} className="border-[0.5px] border-neon-cyan" />
          ))}
        </div>

        {/* Game Elements */}
        {!isGameOver && (
          <>
            {/* Food */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 1 }}
              className="absolute bg-neon-pink rounded-sm z-10 shadow-[0_0_10px_#ff00ff]"
              style={{
                width: `${100 / GRID_SIZE}%`,
                height: `${100 / GRID_SIZE}%`,
                left: `${(food.x / GRID_SIZE) * 100}%`,
                top: `${(food.y / GRID_SIZE) * 100}%`,
              }}
            />

            {/* Snake */}
            {snake.map((p, i) => (
              <div
                key={`${p.x}-${p.y}-${i}`}
                className={`absolute rounded-sm transition-all duration-75 ${i === 0 ? 'bg-neon-cyan z-20 shadow-[0_0_15px_#00ffff]' : 'bg-neon-cyan/60 z-10'}`}
                style={{
                  width: `${100 / GRID_SIZE}%`,
                  height: `${100 / GRID_SIZE}%`,
                  left: `${(p.x / GRID_SIZE) * 100}%`,
                  top: `${(p.y / GRID_SIZE) * 100}%`,
                }}
              />
            ))}
          </>
        )}

        {/* Screens Overlay */}
        <AnimatePresence>
          {isPaused && !isGameOver && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-deep-dark/80 backdrop-blur-sm z-30 flex flex-col items-center justify-center p-8 text-center"
            >
              <h2 className="text-4xl font-bold neon-text-cyan mb-4 italic tracking-tight">READY?</h2>
              <p className="text-white/60 mb-8 max-w-xs">Use Arrow keys to move and Space to toggle pause.</p>
              <button
                onClick={() => setIsPaused(false)}
                className="group relative px-8 py-3 overflow-hidden rounded-full border border-neon-cyan text-neon-cyan transition-all hover:bg-neon-cyan hover:text-deep-dark"
              >
                <div className="flex items-center gap-2">
                  <Play size={20} fill="currentColor" />
                  <span className="font-bold tracking-widest uppercase text-sm">Start Game</span>
                </div>
              </button>
            </motion.div>
          )}

          {isGameOver && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute inset-0 bg-deep-dark/90 backdrop-blur-md z-40 flex flex-col items-center justify-center p-8 text-center"
            >
              <h2 className="text-5xl font-black neon-text-pink mb-2 italic transform -skew-x-12">SYSTEM CRASH</h2>
              <p className="text-white/60 mb-8 uppercase tracking-widest text-xs">Game Over</p>
              
              <div className="mb-8 font-mono">
                <p className="text-white/40 text-xs uppercase mb-1">Final Score</p>
                <p className="text-4xl text-neon-cyan font-bold">{score}</p>
              </div>

              <button
                onClick={resetGame}
                className="flex items-center gap-2 bg-neon-cyan text-deep-dark px-10 py-4 rounded-full font-black uppercase tracking-tighter hover:scale-105 transition-transform"
              >
                <RotateCcw size={20} />
                Try Again
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Desktop Helper */}
      <div className="hidden md:flex gap-4 text-xs font-mono text-white/20 uppercase tracking-[0.2em] mb-4">
        <span>[Arrow Keys] Change Direction</span>
        <span>[Space] Pause</span>
      </div>

      {/* Mobile Controls */}
      <div className="grid grid-cols-3 gap-2 md:hidden">
        <div />
        <button onClick={() => direction !== 'DOWN' && setDirection('UP')} className="w-14 h-14 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center active:bg-neon-cyan/20">
          <div className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-bottom-[12px] border-b-white/50" />
        </button>
        <div />
        <button onClick={() => direction !== 'RIGHT' && setDirection('LEFT')} className="w-14 h-14 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center active:bg-neon-cyan/20">
          <div className="w-0 h-0 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent border-right-[12px] border-r-white/50" />
        </button>
        <button onClick={() => setIsPaused(p => !p)} className="w-14 h-14 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center active:bg-neon-cyan/20">
          {isPaused ? <Play size={20} className="text-neon-cyan" /> : <div className="w-4 h-4 flex gap-1"><div className="w-1.5 h-full bg-white/50" /><div className="w-1.5 h-full bg-white/50" /></div>}
        </button>
        <button onClick={() => direction !== 'LEFT' && setDirection('RIGHT')} className="w-14 h-14 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center active:bg-neon-cyan/20">
          <div className="w-0 h-0 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent border-left-[12px] border-l-white/50" />
        </button>
        <div />
        <button onClick={() => direction !== 'UP' && setDirection('DOWN')} className="w-14 h-14 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center active:bg-neon-cyan/20">
           <div className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-top-[12px] border-t-white/50" />
        </button>
        <div />
      </div>
    </div>
  );
}
