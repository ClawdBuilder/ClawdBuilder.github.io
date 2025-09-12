'use client';

import React, { useEffect, useState } from 'react';

type MovingOrbProps = {
  minCount?: number;
  maxCount?: number;
  minSpeedSec?: number;
  maxSpeedSec?: number;
};

const MovingOrb: React.FC<MovingOrbProps> = ({
  minCount = 3,
  maxCount = 6,
  // Increase durations (slower movement) to cap max speed
  minSpeedSec = 14,
  maxSpeedSec = 24,
}) => {
  const [orbs, setOrbs] = useState<Array<{
    id: number;
    size: string;
    color: string;
    speed: number;
    delay: number;
    top: string;
  }>>([]);

  useEffect(() => {
    // Generate randomized values on client after mount to avoid hydration issues
    const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
    const randomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
    const randomFloat = (min: number, max: number) => Math.random() * (max - min) + min;

    const orbCount = clamp(randomInt(minCount, maxCount), 1, 10);

    // Available color combinations (theme-aligned)
    const colorOptions = [
      'from-cyan-400 to-purple-500',
      'from-purple-400 to-pink-500',
      'from-blue-400 to-cyan-500',
      'from-emerald-400 to-teal-500',
      'from-orange-400 to-red-500',
      'from-green-400 to-blue-500',
      'from-pink-400 to-rose-500',
      'from-indigo-400 to-purple-500',
      'from-yellow-400 to-orange-500',
      'from-red-400 to-pink-500',
      'from-teal-400 to-cyan-500',
      'from-violet-400 to-purple-500',
      'from-lime-400 to-green-500',
      'from-amber-400 to-yellow-500',
      'from-sky-400 to-blue-500'
    ];
    
    // Available sizes (theme-visible) - capped to avoid oversized blobs
    const sizeOptions = ['w-3 h-3', 'w-4 h-4', 'w-5 h-5', 'w-6 h-6'];

    const orbConfigs = Array.from({ length: orbCount }, (_, index) => {
      const color = colorOptions[randomInt(0, colorOptions.length - 1)];
      const size = sizeOptions[randomInt(0, sizeOptions.length - 1)];
      const sizeValue = parseFloat(size.split(' ')[0].replace('w-', ''));
      const speed = randomFloat(minSpeedSec, maxSpeedSec);
      const delay = randomFloat(0, 7);

      return {
        id: index + 1,
        size,
        color,
        speed,
        delay,
        top: `${-sizeValue * 2}px`,
      };
    });
    
    setOrbs(orbConfigs);
  }, [minCount, maxCount, minSpeedSec, maxSpeedSec]);

  return (
    <div className="separator-band h-1 relative overflow-visible" style={{ margin: 0, padding: 0, zIndex: 1000 }}>
      {/* Thin bright horizontal gradient line */}
      <div className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-60 shadow-sm shadow-cyan-400/30" style={{ top: '0', left: '0' }} />
      
      {/* Multiple moving orbs with random speeds */}
      {orbs.map((orb) => (
        <div
          key={orb.id}
          className={`${orb.size} bg-gradient-to-r ${orb.color} rounded-full shadow-lg shadow-cyan-400/50`}
          style={{
            // Position relative to the separator band between sections
            position: 'absolute',
            top: '50%',
            left: '-50px',
            transform: 'translateY(-50%)',
            zIndex: 1000,
            // Use standard CSS properties; inline styles do not support !important
            animationName: 'orbHorizontal',
            animationDuration: `${orb.speed}s`,
            animationTimingFunction: 'linear',
            animationIterationCount: 'infinite',
            animationDelay: `${orb.delay}s`,
            willChange: 'transform',
            pointerEvents: 'none'
          }}
        />
      ))}
    </div>
  );
};

export default MovingOrb;