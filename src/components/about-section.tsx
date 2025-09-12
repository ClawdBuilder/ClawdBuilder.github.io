'use client';

import { motion } from 'framer-motion';
import { Code, Database, Globe } from 'lucide-react';
import { useState, useEffect } from 'react';

export function AboutSection() {
  const [particles, setParticles] = useState<Array<{id: number, left: string, top: string, duration: number, delay: number}>>([]);

  useEffect(() => {
    // Use deterministic values to avoid hydration mismatch
    const seedValues = [
      { left: 28.456, top: 74.123, duration: 4.4, delay: 0.5 },
      { left: 81.234, top: 31.789, duration: 3.7, delay: 1.3 },
      { left: 47.891, top: 86.456, duration: 5.3, delay: 0.8 },
      { left: 92.567, top: 19.234, duration: 4.9, delay: 1.7 },
      { left: 36.789, top: 63.567, duration: 3.1, delay: 0.2 },
      { left: 74.123, top: 48.891, duration: 4.6, delay: 1.5 },
      { left: 59.456, top: 92.123, duration: 3.9, delay: 0.7 },
      { left: 13.789, top: 27.456, duration: 5.2, delay: 1.9 },
      { left: 86.234, top: 71.789, duration: 4.1, delay: 0.4 },
      { left: 42.567, top: 55.234, duration: 4.8, delay: 1.0 }
    ];
    
    const particleArray = Array.from({ length: 30 }, (_, i) => {
      const baseIndex = i % seedValues.length;
      const seed = seedValues[baseIndex];
      const offset = Math.floor(i / seedValues.length) * 9.1;
      
      return {
        id: i,
        left: `${(seed.left + offset) % 100}%`,
        top: `${(seed.top + offset * 0.5) % 100}%`,
        duration: seed.duration + (i % 4) * 0.14,
        delay: seed.delay + (i % 6) * 0.09,
      };
    });
    setParticles(particleArray);
  }, []);
  const skills = [
    {
      category: 'Backend Development',
      icon: Database,
      technologies: ['Java', 'Spring Boot', 'Hibernate', 'Spring Security', 'REST APIs', 'Microservices']
    },
    {
      category: 'Database & Storage',
      icon: Database,
      technologies: ['MongoDB', 'MySQL', 'PostgreSQL', 'Redis', 'Elasticsearch', 'JPA']
    },
    {
      category: 'Cloud & DevOps',
      icon: Globe,
      technologies: ['AWS', 'Docker', 'Kubernetes', 'Kafka', 'CI/CD', 'Monitoring']
    },
    {
      category: 'Tools & Testing',
      icon: Code,
      technologies: ['JUnit', 'Mockito', 'Postman', 'Kibana', 'Git', 'Agile']
    }
  ];

  return (
    <section id="about" className="py-16 sm:py-20 bg-black relative overflow-hidden">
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
              About Me
            </span>
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl leading-relaxed tracking-wide max-w-4xl mx-auto px-2 sm:px-0" style={{color: '#E6EEF8'}}>
            I&apos;m a passionate Java Backend Developer with nearly 3 years of experience in building robust, 
            scalable microservices and distributed systems. My journey in software development began 
            during my diploma studies, and I&apos;ve been constantly learning and growing ever since.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center lg:text-left"
          >
            <h3 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">
              <span className="bg-gradient-to-r from-[#F59E0B] to-[#F59E0B] bg-clip-text text-transparent">
                My Journey
              </span>
            </h3>
            <div className="space-y-4 sm:space-y-6 text-base sm:text-lg leading-relaxed max-w-[65ch] mx-auto" style={{color: '#E6EEF8'}}>
              <p>
                My journey in software engineering began at Central Calcutta Polytechnic, where I built 
                a strong foundation in Computer Science. After completing my diploma, I enhanced my skills 
                through Masai School&apos;s intensive Full Stack program, earning the prestigious Rockstar Badge.
              </p>
              <p>
                At Noduco Software, I&apos;ve specialized in Java backend development, working with microservices 
                architecture and cloud technologies. I&apos;ve achieved measurable results like reducing service 
                lookup latency by 40% and improving query execution time by 30% through strategic optimizations.
              </p>
              <p>
                I&apos;m passionate about building robust, scalable systems and solving complex distributed 
                system challenges. My expertise spans from low-level design to high-level architecture, 
                always focusing on performance, reliability, and maintainability.
              </p>
            </div>
          </motion.div>

          {/* Right Content - Skills */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6"
          >
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              const getHaloColor = (category: string) => {
                switch(category) {
                  case 'Backend Development': return 'hover:shadow-cyan-500/30';
                  case 'Database & Storage': return 'hover:shadow-purple-500/30';
                  case 'Cloud & DevOps': return 'hover:shadow-blue-500/30';
                  case 'Tools & Testing': return 'hover:shadow-slate-500/20';
                  default: return 'hover:shadow-cyan-500/30';
                }
              };
              return (
                <motion.div
                  key={skill.category}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`glass-card-accent group stagger-hover transition-all duration-300 ${getHaloColor(skill.category)}`}
                  style={{backgroundColor: 'rgba(12,18,22,0.52)'}}
                >
                  <div className="glass-content p-4 sm:p-6">
                    <div className="flex items-center mb-3 sm:mb-4">
                      <div className={`icon-badge p-2 rounded-lg mr-3 shadow-lg ${
                        skill.category === 'Backend Development' ? 'bg-gradient-to-r from-cyan-400 to-cyan-500' :
                        skill.category === 'Database & Storage' ? 'bg-gradient-to-r from-purple-400 to-purple-500' :
                        skill.category === 'Cloud & DevOps' ? 'bg-gradient-to-r from-blue-400 to-blue-500' :
                        'bg-gradient-to-r from-slate-400 to-slate-500'
                      }`}>
                        <Icon className="skill-icon text-white" size={20} />
                      </div>
                      <h4 className="title-accent text-base sm:text-lg font-semibold text-white">{skill.category}</h4>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skill.technologies.map((tech) => (
                        <div key={tech} className="pill-container">
                          <div className="pill-bg" />
                          <span className="pill pill-text-cyan pill-hover-cyan cursor-default">
                            {tech}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;