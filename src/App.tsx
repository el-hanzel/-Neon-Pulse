import { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import LoadingScreen from './components/LoadingScreen';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import NeonBackground from './components/NeonBackground';
import { Music, Gamepad2, Info } from 'lucide-react';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading for aesthetic effect
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center select-none overflow-x-hidden">
      <NeonBackground />
      
      <AnimatePresence>
        {loading && <LoadingScreen key="loader" />}
      </AnimatePresence>

      {!loading && (
        <div className="w-full flex-1 flex flex-col items-center justify-start overflow-y-auto custom-scrollbar">
          {/* Header */}
          <header className="w-full h-16 border-b border-neon-cyan/20 bg-black/40 backdrop-blur-md flex items-center justify-between px-8 shrink-0 shadow-[0_4px_20px_rgba(6,182,212,0.1)] sticky top-0 z-10">
            <div className="flex items-center gap-4">
              <div className="w-6 h-6 bg-neon-cyan rounded-sm shadow-[0_0_15px_rgba(6,182,212,0.6)] animate-pulse"></div>
              <h1 className="text-xl font-black tracking-tighter uppercase italic text-neon-cyan">
                NeonPulse <span className="text-neon-pink">v2.0</span>
              </h1>
            </div>
            
            <div className="hidden md:flex items-center gap-8 text-[10px] uppercase tracking-widest text-neutral-500">
              <div className="flex flex-col items-end">
                <span className="text-neon-cyan font-bold">System Status</span>
                <span className="text-neutral-300">Online / Optimized</span>
              </div>
              <div className="h-8 w-px bg-neutral-800"></div>
              <div className="flex flex-col items-end">
                <span className="text-neon-pink font-bold">Network Latency</span>
                <span className="text-neutral-300">12ms</span>
              </div>
            </div>
          </header>

          <main className="w-full flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 max-w-[1400px]">
            {/* Left Column: Music & Rank */}
            <div className="lg:col-span-3 flex flex-col gap-6">
              <div className="flex-1 glass-panel rounded-xl p-4 flex flex-col gap-4">
                <h2 className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Audio Transmission</h2>
                <MusicPlayer />
              </div>

              <div className="h-48 glass-panel border-neon-pink/20 rounded-xl p-4 flex flex-col justify-between shadow-[inset_0_0_20px_rgba(236,72,153,0.05)]">
                <div className="flex justify-between items-start">
                  <span className="text-xs font-bold text-neon-pink uppercase tracking-widest">Global Rank</span>
                  <span className="text-2xl font-black italic">#1,204</span>
                </div>
                <div className="space-y-1">
                  <div className="h-1 w-full bg-neutral-800 rounded-full overflow-hidden">
                    <div className="h-full w-[65%] bg-neon-pink shadow-[0_0_10px_rgba(236,72,153,0.5)]"></div>
                  </div>
                  <div className="flex justify-between text-[10px] text-neutral-500 uppercase font-bold">
                    <span>Level 42</span>
                    <span>Level 43</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Middle Column: Game Space */}
            <section className="lg:col-span-6 flex flex-col gap-4">
              <div className="flex-1 bg-[#0a0a0a] border-2 border-neon-cyan/20 rounded-2xl relative overflow-hidden flex items-center justify-center shadow-[0_0_40px_rgba(0,0,0,1)] p-4">
                <SnakeGame />
              </div>
            </section>

            {/* Right Column: Logs & FPS */}
            <aside className="lg:col-span-3 flex flex-col gap-6">
              <div className="flex-1 glass-panel rounded-xl p-4">
                <h2 className="text-xs font-bold text-neutral-500 uppercase tracking-widest mb-4">Neural Feed</h2>
                <div className="space-y-3 font-mono text-[10px]">
                  <div className="flex gap-2 text-neon-cyan"><span className="opacity-40">12:44:02</span><span>User_88 connected</span></div>
                  <div className="flex gap-2 text-neon-pink"><span className="opacity-40">12:44:15</span><span>New High Score detected</span></div>
                  <div className="flex gap-2 text-neutral-500"><span className="opacity-40">12:44:30</span><span>Audio stream synchronized</span></div>
                  <div className="flex gap-2 text-neutral-500"><span className="opacity-40">12:45:01</span><span>Buffer health 100%</span></div>
                  <div className="flex gap-2 text-neutral-500"><span className="opacity-40">12:45:12</span><span>Grid stability nominal</span></div>
                </div>
              </div>

              <div className="p-6 bg-neon-cyan/10 border border-neon-cyan/20 rounded-xl flex flex-col gap-4">
                <div className="flex items-center justify-between text-xs font-bold uppercase">
                  <span className="text-neon-cyan">Visualizer</span>
                  <span className="text-neutral-500">60 FPS</span>
                </div>
                <div className="flex items-end gap-1.5 h-12">
                  {[20, 40, 80, 50, 30, 70, 40, 90, 60, 45].map((h, i) => (
                    <div 
                      key={i} 
                      className="flex-1 bg-neon-cyan/60 rounded-t-sm animate-pulse" 
                      style={{ height: `${h}%`, animationDelay: `${i * 0.1}s` }} 
                    />
                  ))}
                </div>
              </div>
            </aside>
          </main>
          
          {/* Footer */}
          <footer className="w-full h-16 bg-black/60 border-t border-neutral-800 px-8 flex items-center justify-between shrink-0">
            <div className="flex gap-6 text-[10px] text-neutral-500 uppercase font-bold">
              <span>© 2026 DEEPMIND_OS</span>
              <span className="hover:text-neon-cyan cursor-pointer transition-colors underline underline-offset-4">Terms of Service</span>
            </div>
            <div className="flex items-center gap-4 text-[10px] text-neutral-500 uppercase font-bold">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span>Regional Server: London_E4</span>
            </div>
          </footer>
        </div>
      )}
    </div>
  );
}
