/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Music, Gamepad2, Skull, Trophy, Play } from 'lucide-react';
import SnakeGame from './components/SnakeGame.tsx';
import MusicPlayer from './components/MusicPlayer.tsx';
import { DUMMY_TRACKS } from './constants.ts';
import { Track } from './types.ts';

export default function App() {
  const [currentTrack, setCurrentTrack] = useState<Track>(DUMMY_TRACKS[0]);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  const handleScoreChange = (newScore: number) => {
    setScore(newScore);
    if (newScore > highScore) {
      setHighScore(newScore);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-cyan-500 overflow-hidden font-sans">
      {/* Background Ambience */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] rounded-full opacity-10 blur-[120px] transition-colors duration-1000"
          style={{ backgroundColor: currentTrack.color }}
        />
        <div 
          className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[60%] rounded-full opacity-5 blur-[120px] transition-colors duration-1000"
          style={{ backgroundColor: currentTrack.color }}
        />
      </div>

      <header className="relative z-20 pt-8 px-8 flex justify-between items-start">
        <motion.div 
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="flex items-center gap-3"
        >
          <div className="p-2 rounded-lg bg-white/5 border border-white/10">
            <Music size={24} style={{ color: currentTrack.color }} />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tighter uppercase italic">Neon Rhythm</h1>
            <p className="text-[10px] text-gray-500 tracking-[0.2em] uppercase font-mono">Synthwave Experience</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="flex gap-4"
        >
          <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3">
            <Trophy size={16} className="text-yellow-500" />
            <div className="flex flex-col">
              <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Best</span>
              <span className="text-lg font-mono font-bold leading-none">{highScore}</span>
            </div>
          </div>
          <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3">
            <Gamepad2 size={16} style={{ color: currentTrack.color }} />
            <div className="flex flex-col">
              <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Score</span>
              <span className="text-lg font-mono font-bold leading-none">{score}</span>
            </div>
          </div>
        </motion.div>
      </header>

      <main className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-160px)] px-4 gap-12">
        {/* Game Area */}
        <section className="flex flex-col items-center">
          <SnakeGame 
            onScoreChange={handleScoreChange} 
            accentColor={currentTrack.color} 
          />
        </section>

        {/* Player Layout */}
        <section className="w-full max-w-lg mb-8">
          <MusicPlayer 
            currentTrack={currentTrack} 
            onTrackChange={setCurrentTrack} 
          />
        </section>
      </main>

      {/* Decorative Grid */}
      <div className="fixed inset-0 z-0 opacity-20 pointer-events-none" 
        style={{ 
          backgroundImage: `radial-gradient(circle at 2px 2px, ${currentTrack.color} 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} 
      />

      <footer className="fixed bottom-4 left-0 right-0 text-center z-20 pointer-events-none">
        <p className="text-[10px] text-gray-700 uppercase tracking-[0.4em] font-mono">
          Handcrafted AI Synergy &copy; 2026
        </p>
      </footer>
    </div>
  );
}
