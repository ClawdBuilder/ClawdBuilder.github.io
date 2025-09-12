'use client';

import { motion } from 'framer-motion';

interface SectionSeparatorProps {
  variant?: 'gradient' | 'wave' | 'glow';
  className?: string;
}

export function SectionSeparator({ variant = 'gradient', className = '' }: SectionSeparatorProps) {
  if (variant === 'gradient') {
    return (
      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        viewport={{ once: true }}
        className={`relative h-px w-full my-12 ${className}`}
      >
        {/* Main gradient line */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-500/60 to-cyan-400/60 via-50%" />
        {/* Center accent dot */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full shadow-lg shadow-purple-400/50 animate-pulse" />
        {/* Side accent dots */}
        <div className="absolute left-1/4 top-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-purple-400/70 rounded-full" />
        <div className="absolute right-1/4 top-1/2 translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-cyan-400/70 rounded-full" />
      </motion.div>
    );
  }

  if (variant === 'wave') {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className={`relative h-16 w-full my-12 overflow-hidden ${className}`}
      >
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgb(147, 51, 234)" stopOpacity="0" />
              <stop offset="25%" stopColor="rgb(147, 51, 234)" stopOpacity="0.4" />
              <stop offset="50%" stopColor="rgb(168, 85, 247)" stopOpacity="0.7" />
              <stop offset="75%" stopColor="rgb(6, 182, 212)" stopOpacity="0.4" />
              <stop offset="100%" stopColor="rgb(34, 211, 238)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,60 C300,20 600,100 900,60 C1050,40 1150,80 1200,60 L1200,120 L0,120 Z"
            fill="url(#waveGradient)"
          />
        </svg>
      </motion.div>
    );
  }

  if (variant === 'glow') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        viewport={{ once: true }}
        className={`relative h-24 w-full my-12 flex items-center justify-center ${className}`}
      >
        <div className="relative">
          <div className="w-32 h-px bg-gradient-to-r from-purple-500 to-cyan-400" />
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full blur-md opacity-60" />
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-gradient-to-r from-purple-400 to-cyan-300 rounded-full" />
        </div>
      </motion.div>
    );
  }

  return null;
}