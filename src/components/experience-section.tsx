'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Briefcase, MapPin } from 'lucide-react';


export function ExperienceSection() {
  const [particles, setParticles] = useState<Array<{id: number, left: string, top: string, duration: number, delay: number}>>([]);

  useEffect(() => {
    // Use deterministic values to avoid hydration mismatch
    const seedValues = [
      { left: 18.234, top: 65.432, duration: 4.2, delay: 0.6 },
      { left: 73.891, top: 23.567, duration: 3.8, delay: 1.4 },
      { left: 45.678, top: 89.123, duration: 5.1, delay: 0.3 },
      { left: 91.234, top: 12.789, duration: 4.7, delay: 1.8 },
      { left: 27.456, top: 78.345, duration: 3.5, delay: 0.9 },
      { left: 64.789, top: 34.567, duration: 4.9, delay: 1.2 },
      { left: 82.345, top: 56.789, duration: 3.3, delay: 0.7 },
      { left: 39.567, top: 91.234, duration: 5.3, delay: 1.6 },
      { left: 76.123, top: 45.678, duration: 4.1, delay: 0.4 },
      { left: 53.789, top: 67.890, duration: 4.5, delay: 1.1 }
    ];
    
    const particleArray = Array.from({ length: 50 }, (_, i) => {
      const baseIndex = i % seedValues.length;
      const seed = seedValues[baseIndex];
      const offset = Math.floor(i / seedValues.length) * 6.7;
      
      return {
        id: i,
        left: `${(seed.left + offset) % 100}%`,
        top: `${(seed.top + offset * 0.8) % 100}%`,
        duration: seed.duration + (i % 4) * 0.15,
        delay: seed.delay + (i % 6) * 0.08,
      };
    });
    setParticles(particleArray);
  }, []);

  const experiences = [
    {
      title: 'Software Engineer',
      company: 'Noduco Software Pvt. Ltd.',
      location: 'Remote',
      duration: 'Feb 2023 – Present',
      current: true,
      companyUrl: 'https://noduco.com',
      type: 'Full-time',
      description: 'Engineering scalable microservices and distributed systems with Java & Spring Boot, powering high-performance cloud platforms.',
      responsibilities: [
        'Redesigned workflows with unique request IDs for idempotency',
        'Built automated recovery with cron jobs to replay failed requests',
        'Enhanced system reliability through automated error recovery',
        'Developed Python scripts for legacy data migration and sync',
        'Optimized MongoDB queries by eliminating regex searches'
      ],
      technologies: ['Java', 'Spring Boot', 'MongoDB', 'Redis', 'Python', 'Microservices', 'Kubernetes', 'Docker'],
      achievements: [
        'Reduced service lookup latency by 40% through data consolidation',
        'Cut manual intervention by ~80% with automated recovery mechanisms',
        'Improved query execution time by 30% through MongoDB optimization',
        'Minimized duplicate processing and enhanced API consistency'
      ]
    }
  ]

  return (
    <section id="experience" className="py-16 sm:py-20 bg-black relative overflow-hidden">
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
              Professional Experience
            </span>
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl leading-relaxed tracking-wide max-w-3xl mx-auto px-2 sm:px-0" style={{color: '#E6EEF8'}}>
            My professional journey in software engineering, building impactful solutions and growing as a developer.
          </p>
        </motion.div>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <div key={index} className="space-y-6">
              {/* Company Header */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center mb-8"
              >
                <div className="flex items-center justify-center space-x-3 mb-3">
                  <div className="bg-cyan-500/80 p-2 rounded-lg shadow-lg shadow-cyan-500/30">
                    <Briefcase className="text-white" size={20} />
                  </div>
                  <div>
                    <h3 className="font-black text-2xl text-white mb-1">{exp.title}</h3>
                    <a href={exp.companyUrl || '#'} className="font-semibold hover:underline cursor-pointer transition-all duration-300">
                      <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent text-lg">
                        {exp.company}
                      </span>
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center justify-center space-x-4 text-sm text-gray-300">
                  <div className="pill-container">
                    <div className="pill-bg" />
                    <span className="pill pill-text-blue pill-hover-blue">
                      {exp.duration}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin size={16} />
                    <span>{exp.location}</span>
                  </div>
                  {exp.current && (
                    <div className="pill-container">
                      <div className="pill-bg" />
                      <span className="pill pill-text-green pill-hover-green animate-pulse font-bold">
                        Current
                      </span>
                    </div>
                  )}
                </div>
                
                <p className="text-gray-300 mt-4 max-w-3xl mx-auto">{exp.description}</p>
              </motion.div>

              {/* Two Card Layout */}
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Responsibilities Card */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.2 }}
                  viewport={{ once: true }}
                  className="glass-card-accent cyan-hover group stagger-hover transition-all duration-300 p-6"
                  style={{backgroundColor: 'rgba(12,18,22,0.52)'}}
                >
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                    <h4 className="font-semibold text-white text-lg">Key Responsibilities</h4>
                  </div>
                  
                  <ul className="space-y-3 mb-6">
                    {exp.responsibilities.map((resp, respIndex) => (
                      <li key={respIndex} className="flex items-start space-x-2 text-sm text-gray-300">
                        <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0 shadow-sm shadow-blue-400/50"></div>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="border-t border-gray-600/30 pt-4">
                    <h5 className="text-xs font-medium text-gray-400 mb-3 uppercase tracking-wider">Technologies</h5>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <motion.div
                          key={tech}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: techIndex * 0.05 }}
                          viewport={{ once: true }}
                          className="pill-container"
                        >
                          <div className="pill-bg" />
                          <span className="pill pill-text-cyan pill-hover-cyan cursor-default">
                            {tech}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>

                {/* Achievements Card */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
                  viewport={{ once: true }}
                  className="glass-card-accent group stagger-hover transition-all duration-300 p-6"
                  style={{backgroundColor: 'rgba(12,18,22,0.52)'}}
                >
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                    <h4 className="font-semibold text-white text-lg">Key Achievements</h4>
                  </div>
                  
                  <ul className="space-y-3">
                    {exp.achievements.map((achievement, achIndex) => {
                      const getAchievementIcon = (text: string) => {
                        if (text.toLowerCase().includes('performance') || text.toLowerCase().includes('speed') || text.toLowerCase().includes('faster')) {
                          return <span className="text-sm">⚡</span>;
                        }
                        if (text.toLowerCase().includes('optimization') || text.toLowerCase().includes('improved') || text.toLowerCase().includes('reduced')) {
                          return <span className="text-sm">📊</span>;
                        }
                        if (text.toLowerCase().includes('automation') || text.toLowerCase().includes('automated') || text.toLowerCase().includes('bot')) {
                          return <span className="text-sm">🤖</span>;
                        }
                        if (text.toLowerCase().includes('growth') || text.toLowerCase().includes('increased') || text.toLowerCase().includes('revenue')) {
                          return <span className="text-sm">📈</span>;
                        }
                        return <span className="text-sm">🏆</span>;
                      };
                      
                      return (
                        <li
                          key={achIndex}
                          className="flex items-start space-x-2 text-sm text-gray-300"
                        >
                          <div className="mt-0.5 flex-shrink-0">
                            {getAchievementIcon(achievement)}
                          </div>
                          <span>{achievement}</span>
                        </li>
                      );
                    })}
                  </ul>
                </motion.div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}