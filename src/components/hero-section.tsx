'use client';

import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react';

import Image from 'next/image';
import { useState, useEffect } from 'react';

const HeroSection = () => {
  const [particles, setParticles] = useState<Array<{id: number, left: string, top: string, duration: number, delay: number}>>([]);

  useEffect(() => {
    // Use deterministic values to avoid hydration mismatch
    const seedValues = [
      { left: 41.567, top: 83.234, duration: 4.1, delay: 0.4 },
      { left: 77.891, top: 26.789, duration: 3.6, delay: 1.6 },
      { left: 29.345, top: 67.123, duration: 5.0, delay: 0.1 },
      { left: 85.678, top: 44.567, duration: 4.8, delay: 1.2 },
      { left: 52.234, top: 91.345, duration: 3.2, delay: 0.9 },
      { left: 18.789, top: 35.678, duration: 4.5, delay: 1.4 },
      { left: 93.456, top: 72.891, duration: 3.8, delay: 0.6 },
      { left: 66.123, top: 18.234, duration: 5.1, delay: 1.8 },
      { left: 34.789, top: 89.567, duration: 4.2, delay: 0.3 },
      { left: 71.345, top: 53.789, duration: 4.7, delay: 1.1 }
    ];
    
    const particleArray = Array.from({ length: 50 }, (_, i) => {
      const baseIndex = i % seedValues.length;
      const seed = seedValues[baseIndex];
      const offset = Math.floor(i / seedValues.length) * 8.2;
      
      return {
        id: i,
        left: `${(seed.left + offset) % 100}%`,
        top: `${(seed.top + offset * 0.6) % 100}%`,
        duration: seed.duration + (i % 5) * 0.12,
        delay: seed.delay + (i % 8) * 0.06,
      };
    });
    setParticles(particleArray);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-8 pb-4 sm:pt-12 sm:pb-6 bg-black relative overflow-hidden">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/10 to-cyan-900/20 animate-pulse"></div>
      
      {/* Moving Particles */}
      <div className="absolute inset-0">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute w-1 h-1 bg-white/20 rounded-full"
            style={{
              left: particle.left,
              top: particle.top,
            }}
            animate={{
              y: [-20, -100],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
            }}
          />
        ))}
      </div>
      <div className="w-full max-w-[1400px] mx-auto flex flex-col lg:flex-row items-center gap-8 sm:gap-12 md:gap-16 lg:gap-20 xl:gap-24">
        {/* Text Content */}
        <div className="w-full md:w-3/5 lg:w-[55%] text-center lg:text-left order-2 lg:order-1">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.3, delayChildren: 0.5 }}
        >
          {/* Headline: Mobile-first responsive sizing */}
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black text-white tracking-tight leading-[1.1] mb-4 sm:mb-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="block text-white" style={{marginTop: '0', paddingBottom: '0.1em'}}>
              Building the
            </span>
            <span className="block bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] via-[#7C3AED] to-[#F472B6] bg-clip-text text-transparent" style={{marginTop: '0', marginBottom: '0'}}>
              Future,
            </span>
            <span className="block bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] via-[#7C3AED] to-[#F472B6] bg-clip-text text-transparent" style={{marginTop: '0', paddingBottom: '0.1em'}}>
              Line by Line.
            </span>
          </motion.h1>

          {/* Body text: Responsive sizing and spacing */}
          <motion.p
            className="text-lg sm:text-xl md:text-2xl leading-relaxed tracking-wide max-w-xl mx-auto lg:mx-0 mb-6 sm:mb-8 px-2 sm:px-0" style={{color: '#E6EEF8'}}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.4 }}
          >
            I&apos;m <span className="font-bold bg-gradient-to-r from-[#F59E0B] to-[#F59E0B] bg-clip-text text-transparent">Mriganka</span>, a Java Backend Developer passionate about building efficient and scalable microservices solutions.
          </motion.p>

          {/* Buttons: Responsive design */}
          <motion.div
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.6 }}
          >
            <motion.a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 sm:gap-3 px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 rounded-[12px] h-10 sm:h-11 md:h-12 text-sm sm:text-base font-semibold bg-gradient-to-r from-[#06B6D4] to-[#3B82F6] text-white w-full sm:w-auto shadow-lg shadow-cyan-500/30 border border-cyan-400/30 focus-ring cursor-pointer will-change-transform"
              whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
            >
              See projects
              <ExternalLink className="h-4 w-4" />
            </motion.a>

            <motion.a
              href="/resume.pdf"
              download="Mriganka_Resume.pdf"
              className="inline-flex items-center justify-center gap-2 sm:gap-3 px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 rounded-[12px] h-10 sm:h-11 md:h-12 text-sm sm:text-base font-semibold border border-white/20 backdrop-blur-sm text-white w-full sm:w-auto focus-ring will-change-transform"
              style={{backgroundColor: 'rgba(12,18,22,0.52)'}}
              whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
            >
              Resume
              <ExternalLink className="h-4 w-4" />
            </motion.a>
          </motion.div>

          {/* Social Icons */}
          <motion.div
            className="flex gap-3 justify-center lg:justify-start mt-6 sm:mt-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.8 }}
          >
            <motion.a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit GitHub profile"
              className="w-10 h-10 sm:w-12 sm:h-12 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg sm:rounded-xl flex items-center justify-center text-white/70 will-change-transform"
              whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
            >
              <Github className="w-4 h-4 sm:w-5 sm:h-5" />
            </motion.a>
            <motion.a
                href="https://linkedin.com/in/mriganka-chakraborty"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit LinkedIn profile"
                className="w-10 h-10 sm:w-12 sm:h-12 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg sm:rounded-xl flex items-center justify-center text-white/70 will-change-transform"
              whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
            >
              <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />
            </motion.a>
            <motion.a
                href="mailto:mriganka.chakraborty@example.com"
                aria-label="Send email"
                className="w-10 h-10 sm:w-12 sm:h-12 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg sm:rounded-xl flex items-center justify-center text-white/70 will-change-transform"
              whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
            >
              <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
            </motion.a>
          </motion.div>

        </motion.div>
      </div>

        {/* Avatar Section */}
        <motion.div
          className="w-full md:w-2/5 lg:w-[45%] flex justify-center lg:justify-end items-center order-1 lg:order-2"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, duration: 1.2, ease: 'easeOut' }}
        >
        <div className="relative flex-shrink-0">
          <motion.div
            className="w-48 h-48 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 xl:w-96 xl:h-96 aspect-square rounded-full p-1 bg-gradient-to-br from-cyan-400 via-purple-500 to-pink-500"
            animate={{
              rotate: [0, 360],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <Image
              src="/assets/hero-avatar.png"
              alt="Mriganka - Full Stack Developer and Software Engineer"
              width={384}
              height={384}
              sizes="(max-width: 640px) 200px, (max-width: 768px) 280px, 384px"
              className="w-full h-full aspect-square rounded-full object-cover"
              priority
            />
          </motion.div>


          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;