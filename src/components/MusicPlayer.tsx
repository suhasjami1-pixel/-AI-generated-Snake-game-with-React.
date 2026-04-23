/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DUMMY_TRACKS } from '../constants';
import { Track } from '../types';

interface MusicPlayerProps {
  currentTrack: Track;
  onTrackChange: (track: Track) => void;
}

export default function MusicPlayer({ currentTrack, onTrackChange }: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log("Playback blocked or failed", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrack]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    const currentIndex = DUMMY_TRACKS.findIndex(t => t.id === currentTrack.id);
    const nextIndex = (currentIndex + 1) % DUMMY_TRACKS.length;
    onTrackChange(DUMMY_TRACKS[nextIndex]);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    const currentIndex = DUMMY_TRACKS.findIndex(t => t.id === currentTrack.id);
    const prevIndex = (currentIndex - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length;
    onTrackChange(DUMMY_TRACKS[prevIndex]);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleEnded = () => {
    handleNext();
  };

  return (
    <div className="w-full max-w-md bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
      {/* Background Glow */}
      <div 
        className="absolute -top-24 -right-24 w-48 h-48 rounded-full blur-[80px] opacity-20 transition-colors duration-1000"
        style={{ backgroundColor: currentTrack.color }}
      />
      
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />

      <div className="flex items-center gap-6 relative z-10">
        <div 
          className="w-20 h-20 rounded-xl flex items-center justify-center shadow-lg transition-all duration-500 overflow-hidden"
          style={{ 
            backgroundColor: `${currentTrack.color}22`,
            border: `1px solid ${currentTrack.color}44`,
            boxShadow: `0 0 20px ${currentTrack.color}22`
          }}
        >
          <motion.div
            key={currentTrack.id}
            initial={{ scale: 0.5, rotate: -20, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            className="flex items-center justify-center w-full h-full"
          >
            <Music size={32} style={{ color: currentTrack.color }} />
          </motion.div>
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-xl font-bold text-white truncate">{currentTrack.title}</h3>
          <p className="text-sm font-medium text-gray-400 truncate tracking-wide uppercase">{currentTrack.artist}</p>
          <p className="text-xs text-gray-600 mt-1 line-clamp-1">{currentTrack.description}</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-8 mb-6">
        <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
          <motion.div 
            className="h-full transition-all duration-300"
            style={{ width: `${progress}%`, backgroundColor: currentTrack.color }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <button className="text-gray-500 hover:text-white transition-colors">
          <Volume2 size={20} />
        </button>

        <div className="flex items-center gap-6">
          <button 
            onClick={handlePrev}
            className="text-gray-400 hover:text-white transition-all transform hover:scale-110 active:scale-95"
          >
            <SkipBack size={24} fill="currentColor" />
          </button>

          <button
            onClick={togglePlay}
            className="w-14 h-14 rounded-full flex items-center justify-center transition-all p-4 shadow-xl transform hover:scale-105 active:scale-90"
            style={{ backgroundColor: currentTrack.color, boxShadow: `0 0 15px ${currentTrack.color}88` }}
          >
            {isPlaying ? (
              <Pause size={24} fill="black" className="text-black" />
            ) : (
              <Play size={24} fill="black" className="text-black ml-1" />
            )}
          </button>

          <button 
            onClick={handleNext}
            className="text-gray-400 hover:text-white transition-all transform hover:scale-110 active:scale-95"
          >
            <SkipForward size={24} fill="currentColor" />
          </button>
        </div>

        <div className="w-5" /> {/* Spacer */}
      </div>

      {/* Track List Mini (Optional/Indicator) */}
      <div className="mt-6 pt-4 border-t border-white/5 flex gap-2 overflow-x-auto no-scrollbar">
        {DUMMY_TRACKS.map((track) => (
          <button
            key={track.id}
            onClick={() => {
              onTrackChange(track);
              setIsPlaying(true);
            }}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              currentTrack.id === track.id ? 'w-6' : 'opacity-30'
            }`}
            style={{ backgroundColor: track.color }}
          />
        ))}
      </div>
    </div>
  );
}
