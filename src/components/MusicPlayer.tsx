import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const PLAYLIST = [
  {
    id: 1,
    title: "Cyber City Lights",
    artist: "SynthWave AI",
    duration: "3:45",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "from-neon-cyan/20 to-transparent"
  },
  {
    id: 2,
    title: "Midnight Drive",
    artist: "RetroFuture",
    duration: "4:12",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    color: "from-neon-pink/20 to-transparent"
  },
  {
    id: 3,
    title: "Digital Horizon",
    artist: "Vector Grid",
    duration: "3:28",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    color: "from-neon-purple/20 to-transparent"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = PLAYLIST[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % PLAYLIST.length);
    setProgress(0);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + PLAYLIST.length) % PLAYLIST.length);
    setProgress(0);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  return (
    <div className="w-full flex flex-col gap-4">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={nextTrack}
      />

      {/* Playlist */}
      <div className="space-y-2">
        {PLAYLIST.map((track, i) => (
          <div
            key={track.id}
            onClick={() => {
              setCurrentTrackIndex(i);
              setIsPlaying(true);
            }}
            className={`group p-3 rounded-lg cursor-pointer border transition-all flex items-center justify-between ${
              i === currentTrackIndex 
                ? 'bg-neon-cyan/10 border-neon-cyan/30' 
                : 'bg-transparent border-transparent hover:bg-neutral-900 hover:border-neutral-800'
            }`}
          >
            <div className="flex flex-col">
              <span className={`text-sm font-medium ${i === currentTrackIndex ? 'text-neon-cyan' : 'text-neutral-300'}`}>
                {track.title}
              </span>
              <span className="text-[10px] text-neutral-500 uppercase tracking-wider">{track.artist}</span>
            </div>
            {i === currentTrackIndex ? (
               <div className="w-2 h-2 bg-neon-cyan rounded-full shadow-[0_0_8px_rgba(6,182,212,1)] animate-pulse" />
            ) : (
              <span className="text-[10px] text-neutral-600 font-mono">{track.duration}</span>
            )}
          </div>
        ))}
      </div>

      {/* Main Player Component (Condensed for Sidebar) */}
      <div className="mt-4 pt-4 border-t border-neutral-800">
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
             <div className="flex flex-col">
                <span className="text-xs font-bold text-white truncate max-w-[120px]">{currentTrack.title}</span>
                <span className="text-[10px] text-neutral-500">{currentTrack.artist}</span>
             </div>
             <div className="flex items-center gap-3">
                <button onClick={prevTrack} className="text-neutral-500 hover:text-white transition-colors">
                  <SkipBack size={16} />
                </button>
                <button 
                  onClick={togglePlay}
                  className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition-transform"
                >
                  {isPlaying ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
                </button>
                <button onClick={nextTrack} className="text-neutral-500 hover:text-white transition-colors">
                  <SkipForward size={16} />
                </button>
             </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[9px] font-mono text-neutral-500">00:00</span>
            <div className="flex-1 h-1 bg-neutral-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-neon-cyan shadow-[0_0_8px_rgba(6,182,212,0.8)]"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-[9px] font-mono text-neutral-500">{currentTrack.duration}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
