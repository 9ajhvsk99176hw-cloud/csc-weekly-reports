'use client';

import { motion } from 'framer-motion';

export function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Gradient orbs */}
      <motion.div
        animate={{ x: [0, 50, -30, 0], y: [0, -30, 20, 0], scale: [1, 1.2, 0.9, 1] }}
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[-150px] right-[-100px] w-[500px] h-[500px] rounded-full bg-blue-600/20 blur-[120px]"
      />
      <motion.div
        animate={{ x: [0, -40, 30, 0], y: [0, 40, -20, 0], scale: [1, 0.9, 1.1, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut', delay: 5 }}
        className="absolute bottom-[-100px] left-[-100px] w-[400px] h-[400px] rounded-full bg-purple-600/20 blur-[100px]"
      />
      <motion.div
        animate={{ x: [0, 30, -40, 0], y: [0, -50, 30, 0], scale: [1, 1.1, 0.8, 1] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut', delay: 10 }}
        className="absolute top-1/2 left-1/2 w-[350px] h-[350px] rounded-full bg-cyan-600/15 blur-[100px]"
      />
      <motion.div
        animate={{ x: [0, -20, 40, 0], y: [0, 30, -40, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut', delay: 7 }}
        className="absolute top-[20%] right-[20%] w-[300px] h-[300px] rounded-full bg-pink-600/15 blur-[90px]"
      />

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
        backgroundSize: '60px 60px'
      }} />

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900/80 via-slate-950 to-black" />
    </div>
  );
}
