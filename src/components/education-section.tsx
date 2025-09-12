'use client';

import { motion } from 'framer-motion';
import { GraduationCap, Award } from 'lucide-react';
import { useState, useEffect } from 'react';

export function EducationSection() {
  const [particles, setParticles] = useState<Array<{id: number, left: string, top: string, duration: number, delay: number}>>([]);

  useEffect(() => {
    // Use deterministic values to avoid hydration mismatch
    const seedValues = [
      { left: 32.145, top: 71.892, duration: 4.3, delay: 0.7 },
      { left: 68.734, top: 19.456, duration: 3.9, delay: 1.5 },
      { left: 51.289, top: 84.673, duration: 5.2, delay: 0.2 },
      { left: 87.456, top: 37.891, duration: 4.6, delay: 1.9 },
      { left: 23.678, top: 92.134, duration: 3.7, delay: 0.8 },
      { left: 79.123, top: 28.567, duration: 4.8, delay: 1.3 },
      { left: 46.789, top: 63.245, duration: 3.4, delay: 0.5 },
      { left: 94.567, top: 15.789, duration: 5.4, delay: 1.7 },
      { left: 61.234, top: 78.456, duration: 4.0, delay: 0.9 },
      { left: 38.891, top: 52.123, duration: 4.4, delay: 1.0 }
    ];
    
    const particleArray = Array.from({ length: 50 }, (_, i) => {
      const baseIndex = i % seedValues.length;
      const seed = seedValues[baseIndex];
      const offset = Math.floor(i / seedValues.length) * 7.1;
      
      return {
        id: i,
        left: `${(seed.left + offset) % 100}%`,
        top: `${(seed.top + offset * 0.9) % 100}%`,
        duration: seed.duration + (i % 3) * 0.18,
        delay: seed.delay + (i % 7) * 0.07,
      };
    });
    setParticles(particleArray);
  }, []);
  const education = [
    {
      degree: 'Bachelor of Business Administration (BBA)',
      school: 'Amrita Vishwa Vidyapeetham Online',
      period: 'Oct 2021 - Sep 2024',
      gpa: '9.0/10 CGPA',
      description: 'Comprehensive business administration degree with focus on management, finance, and strategic planning.',
      achievements: [
        'Business strategy and management principles',
        'Financial analysis and planning',
        'Leadership and organizational behavior'
      ]
    },
    {
      degree: 'Diploma in Computer Science & Technology',
      school: 'Central Calcutta Polytechnic',
      period: 'Aug 2018 - Jul 2021',
      gpa: '7.27/10',
      description: 'Comprehensive study of computer science fundamentals, programming languages, and software development methodologies.',
      achievements: [
        'Strong foundation in programming and algorithms',
        'Database management and system design',
        'Web development and software engineering principles'
      ]
    }
  ];

  return (
    <section id="education" className="py-16 sm:py-20 bg-black relative overflow-hidden">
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
      
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black mb-4 sm:mb-6">
            <span className="bg-gradient-to-r from-[#06B6D4] to-[#06B6D4] bg-clip-text text-transparent">
              Education
            </span>
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl leading-relaxed tracking-wide max-w-3xl mx-auto px-2 sm:px-0" style={{color: '#E6EEF8'}}>
            My academic journey that laid the foundation for my career in software engineering.
          </p>
        </motion.div>

        {/* Timeline Container */}
        <div className="relative max-w-6xl mx-auto">
          {/* Vertical Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-cyan-400 via-purple-500 to-cyan-400 opacity-60"></div>
          
          {/* Timeline Entries */}
          <div className="space-y-16 md:space-y-20">
            {education.map((edu, index) => {
              const isLeft = index % 2 === 0;
              const isFirst = index === 0;
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: isLeft ? -50 : 50, y: 20 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className={`relative flex items-center ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'} flex-col md:gap-8`}
                >
                  {/* Timeline Node */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 z-20 md:relative md:left-auto md:transform-none">
                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      className={`w-4 h-4 rounded-full border-4 border-white shadow-lg transition-all duration-300 ${
                        isFirst ? 'bg-gradient-to-r from-cyan-400 to-purple-500' : 'bg-gradient-to-r from-purple-400 to-pink-500'
                      }`}
                      style={{
                        boxShadow: isFirst ? '0 0 20px rgba(6,182,212,0.4)' : '0 0 20px rgba(168,85,247,0.4)'
                      }}
                    >
                      <div className="absolute inset-0 flex items-center justify-center">
                        <GraduationCap className="w-2 h-2 text-white" />
                      </div>
                    </motion.div>
                  </div>
                  
                  {/* Content Bubble */}
                  <motion.div
                    className={`flex-1 max-w-md mx-auto md:mx-0 mt-8 md:mt-0 ${
                      isLeft ? 'md:text-right md:pr-8' : 'md:text-left md:pl-8'
                    }`}
                  >
                    <motion.div 
                      className={`glass-card-accent group stagger-hover transition-all duration-300 p-6 rounded-2xl backdrop-blur-sm`}
                      style={{backgroundColor: 'rgba(12,18,22,0.52)'}}
                    >
                      {/* Header Row */}
                      <div className={`flex flex-col gap-3 mb-4 ${isLeft ? 'md:items-end' : 'md:items-start'}`}>
                        <h3 className="text-xl font-bold text-white leading-tight">
                          {edu.degree}
                        </h3>
                        <div className="flex items-center gap-2">
                          <span className="px-3 py-1 bg-white/5 border border-cyan-400/30 rounded-full text-sm text-cyan-400">
                            {edu.period}
                          </span>
                        </div>
                      </div>
                      
                      {/* Institution */}
                      <div className={`mb-3 ${isLeft ? 'md:text-right' : 'md:text-left'}`}>
                        <a href="#" className="text-cyan-400 font-medium transition-colors duration-200 hover:underline">
                          {edu.school}
                        </a>
                      </div>
                      
                      {/* Score Badge */}
                      <div className={`mb-4 ${isLeft ? 'md:flex md:justify-end' : 'md:flex md:justify-start'}`}>
                        <div className="pill-container">
                          <div className="pill-bg" />
                          <span className="pill pill-text-cyan pill-hover-cyan inline-flex items-center gap-1">
                            <Award className="w-3 h-3" />
                            {edu.gpa}
                          </span>
                        </div>
                      </div>
                      
                      {/* Description */}
                      <p className={`text-sm leading-relaxed mb-4 ${isLeft ? 'md:text-right' : 'md:text-left'}`} style={{color: '#E6EEF8'}}>
                        {edu.description}
                      </p>
                      
                      {/* Achievements (Collapsed by default) */}
                      <details className="group">
                        <summary className={`cursor-pointer text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors duration-200 list-none ${isLeft ? 'md:text-right' : 'md:text-left'}`}>
                          <span className="flex items-center gap-2 group-open:mb-3">
                            Key Achievements
                            <motion.div
                              animate={{ rotate: 0 }}
                              className="group-open:rotate-180 transition-transform duration-200"
                            >
                              ▼
                            </motion.div>
                          </span>
                        </summary>
                        <ul className={`space-y-2 text-sm ${isLeft ? 'md:text-right' : 'md:text-left'}`}>
                          {edu.achievements.map((achievement, achievementIndex) => (
                            <li key={achievementIndex} className={`flex items-start gap-2 ${isLeft ? 'md:flex-row-reverse md:text-right' : ''}`}>
                              <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                              <span className="leading-relaxed" style={{color: '#E6EEF8'}}>
                                {achievement}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </details>
                    </motion.div>
                  </motion.div>
                  
                  {/* Spacer for opposite side */}
                  <div className="hidden md:block flex-1 max-w-md"></div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default EducationSection;