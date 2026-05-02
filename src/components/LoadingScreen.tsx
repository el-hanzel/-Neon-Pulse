import { motion } from 'motion/react';

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="fixed inset-0 z-50 bg-deep-dark flex flex-col items-center justify-center"
    >
      <div className="relative">
        {/* Neon Ring */}
        <motion.div
          animate={{ 
            rotate: 360,
            boxShadow: [
              "0 0 20px #06b2d2",
              "0 0 40px #ec4899",
              "0 0 20px #06b2d2"
            ]
          }}
          transition={{ 
            rotate: { duration: 2, repeat: Infinity, ease: "linear" },
            boxShadow: { duration: 2, repeat: Infinity, ease: "easeInOut" }
          }}
          className="w-24 h-24 rounded-full border-4 border-t-neon-cyan border-r-neon-pink border-b-neutral-800 border-l-transparent"
        />
        
        {/* Central Pulse */}
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.5, 1, 0.5]
          }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="w-8 h-8 bg-neon-cyan/50 rounded-full blur-md" />
        </motion.div>
      </div>

      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 font-mono text-neon-cyan tracking-widest uppercase text-sm"
      >
        Booting Neon Pulse...
      </motion.p>
    </motion.div>
  );
}
