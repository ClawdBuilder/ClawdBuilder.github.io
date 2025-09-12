'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Award, Trophy, Star, Calendar } from 'lucide-react'

export function AchievementsSection() {
  const achievements = [
    {
      title: 'Masai Rockstar Badge',
      organization: 'Masai School',
      date: 'Jan 2023',
      description: 'Achieved for extraordinary performance and consistent excellence throughout the Full Stack Developer course.',
      icon: Star,
      color: 'from-yellow-400 to-orange-500',
      category: 'Excellence Award',
      details: [
        'Top performer in the cohort',
        'Consistent high scores across all modules',
        'Leadership in group projects',
        'Mentored fellow students'
      ]
    },
    {
      title: 'Employee of the Month (EOM)',
      organization: 'Noduco Software Pvt. Ltd.',
      date: 'Multiple Times',
      description: 'Recognized for exceptional performance, innovative solutions, and significant contributions to system optimization.',
      icon: Trophy,
      color: 'from-blue-400 to-purple-500',
      category: 'Professional Recognition',
      details: [
        'Reduced service lookup latency by 40%',
        'Improved query execution time by 30%',
        'Implemented automated recovery mechanisms',
        'Cut manual intervention by 80%'
      ]
    },
    {
      title: 'Full Stack Developer',
      organization: 'Masai School',
      date: 'Jan 2023',
      description: 'Comprehensive certification in modern web technologies and software development best practices.',
      icon: Award,
      color: 'from-green-400 to-teal-500',
      category: 'Technical Certification',
      details: [
        'Advanced JavaScript and React',
        'Backend development with Node.js',
        'Database design and optimization',
        'System design and architecture'
      ]
    }
  ]

  // Generate particles for background animation
  const [particles, setParticles] = useState<Array<{id: number, left: string, top: string, duration: number, delay: number}>>([]);
  
  useEffect(() => {
    // Use deterministic values to avoid hydration mismatch
    const seedValues = [
      { left: 54.321, top: 76.543, duration: 4.5, delay: 0.7 },
      { left: 87.654, top: 21.987, duration: 3.9, delay: 1.5 },
      { left: 32.109, top: 89.876, duration: 5.3, delay: 0.4 },
      { left: 78.432, top: 43.210, duration: 4.8, delay: 1.8 },
      { left: 65.987, top: 67.543, duration: 3.2, delay: 0.1 },
      { left: 21.654, top: 94.321, duration: 4.6, delay: 1.3 },
      { left: 96.543, top: 18.765, duration: 3.7, delay: 0.9 },
      { left: 43.876, top: 72.109, duration: 5.5, delay: 1.6 },
      { left: 89.210, top: 35.432, duration: 4.1, delay: 0.6 },
      { left: 56.765, top: 81.987, duration: 4.4, delay: 1.1 }
    ];
    
    setParticles(Array.from({ length: 50 }, (_, i) => {
      const baseIndex = i % seedValues.length;
      const seed = seedValues[baseIndex];
      const offset = Math.floor(i / seedValues.length) * 5.9;
      
      return {
        id: i,
        left: `${(seed.left + offset) % 100}%`,
        top: `${(seed.top + offset * 0.8) % 100}%`,
        duration: seed.duration + (i % 5) * 0.13,
        delay: seed.delay + (i % 6) * 0.07,
      };
    }));
  }, []);

  return (
    <section id="achievements" className="py-16 sm:py-20 bg-black relative overflow-hidden">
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
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
            <span className="bg-gradient-to-r from-[#06B6D4] to-[#06B6D4] bg-clip-text text-transparent">
              Achievements & Recognition
            </span>
          </h2>
          <p className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed" style={{color: '#E6EEF8'}}>
            Recognition for excellence, innovation, and outstanding performance in my professional and educational journey.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon
            return (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="relative group"
              >
                <div className={`glass-card-accent group stagger-hover transition-all duration-300 ${
                  achievement.category === 'Excellence Award' ? 'hover:shadow-2xl hover:shadow-yellow-400/20' :
                  achievement.category === 'Professional Recognition' ? 'hover:shadow-2xl hover:shadow-purple-400/20' :
                  'hover:shadow-2xl hover:shadow-teal-400/20'
                }`} style={{backgroundColor: 'rgba(12,18,22,0.52)'}}>
                  {/* Background gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${achievement.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`} />
                  
                  <div className="relative p-5">
                    {/* Icon */}
                    <div className="relative mb-5">
                      <div className={`absolute inset-0 rounded-full transition-all duration-300 ${
                        achievement.category === 'Excellence Award' ? 'bg-gradient-to-r from-yellow-500/20 to-orange-500/20 group-hover:shadow-lg group-hover:shadow-yellow-400/40' :
                        achievement.category === 'Professional Recognition' ? 'bg-gradient-to-r from-purple-500/20 to-blue-500/20 group-hover:shadow-lg group-hover:shadow-purple-400/40' :
                        'bg-gradient-to-r from-teal-500/20 to-green-500/20 group-hover:shadow-lg group-hover:shadow-teal-400/40'
                      }`}></div>
                      <div className={`relative w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 transform group-hover:scale-125 group-hover:-translate-y-2 group-hover:shadow-xl ${
                        achievement.category === 'Excellence Award' ? 'bg-gradient-to-r from-yellow-500 to-orange-500 shadow-yellow-500/30 group-hover:shadow-yellow-400/50' :
                        achievement.category === 'Professional Recognition' ? 'bg-gradient-to-r from-purple-500 to-blue-500 shadow-purple-500/30 group-hover:shadow-purple-400/50' :
                        'bg-gradient-to-r from-teal-500 to-green-500 shadow-teal-500/30 group-hover:shadow-teal-400/50'
                      }`}>
                        <Icon className="text-white transition-transform duration-300 group-hover:scale-110" size={28} />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-cyan-300 border border-cyan-400/30 px-3 py-1 rounded-full" style={{background: 'linear-gradient(135deg, rgba(6,182,212,0.15), rgba(59,130,246,0.15))', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.1), 0 2px 4px rgba(0,0,0,0.2)'}}>
                        {achievement.category}
                      </span>
                      <div className="flex items-center text-sm text-slate-400">
                        <Calendar size={14} className="mr-1" />
                        {achievement.date}
                      </div>
                    </div>

                    <h3 className="text-2xl font-black mb-2 text-white transition-colors duration-300">
                      {achievement.title}
                    </h3>
                    
                    <p className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent font-semibold mb-3">
                      {achievement.organization}
                    </p>
                    
                    <p className="mb-3 text-xs leading-relaxed" style={{color: '#E6EEF8'}}>
                      {achievement.description}
                    </p>

                    {/* Details */}
                    <div className="space-y-2">
                      <h4 className="text-sm font-semibold text-white mb-2">
                        Key Highlights:
                      </h4>
                      <ul className="space-y-1">
                        {achievement.details.map((detail, detailIndex) => {
                          const words = detail.split(' ');
                          const firstWord = words[0];
                          const restOfText = words.slice(1).join(' ');
                          return (
                            <li
                              key={detailIndex}
                              className="flex items-start text-sm text-slate-200"
                            >
                              <span className="text-cyan-400 mr-2 mt-0.5 flex-shrink-0">✓</span>
                              <span>
                                <span className="text-cyan-300 font-semibold">{firstWord}</span>
                                {restOfText && <span className="text-slate-200"> {restOfText}</span>}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>

                  {/* Hover effect overlay */}
                  <div className="absolute inset-0 bg-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
                </div>
              </motion.div>
            )
          })}
        </div>



        {/* Call to Action */}
        <div className="flex justify-center mt-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="relative max-w-[800px] w-full overflow-hidden rounded-3xl"
          >
            {/* Thin top border gradient */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/60 to-transparent" />

            {/* Animated particles background */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-cyan-400/40 rounded-full animate-pulse" />
              <div className="absolute top-1/3 right-1/3 w-0.5 h-0.5 bg-purple-400/30 rounded-full animate-pulse delay-1000" />
              <div className="absolute bottom-1/3 left-1/2 w-1.5 h-1.5 bg-blue-400/20 rounded-full animate-pulse delay-500" />
              <div className="absolute top-2/3 right-1/4 w-0.5 h-0.5 bg-cyan-300/30 rounded-full animate-pulse delay-700" />
              <div className="absolute bottom-1/4 left-1/3 w-1 h-1 bg-purple-300/25 rounded-full animate-pulse delay-300" />
            </div>

            {/* Glassmorphic background with refined glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/8 via-blue-600/4 to-cyan-600/8 backdrop-blur-lg" />
            
            {/* Main content with compact design */}
             <div className="relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-6 md:p-8 shadow-xl shadow-blue-500/15 before:absolute before:inset-0 before:rounded-3xl before:bg-gradient-to-r before:from-blue-500/15 before:via-purple-500/15 before:to-teal-500/15 before:blur-lg before:-z-10">
              <div className="text-center relative z-10">
                <h3 className="text-3xl md:text-4xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
                    Ready to Achieve More Together?
                  </span>
                </h3>
                <p className="text-slate-300/90 text-base leading-relaxed mb-4 max-w-[600px] mx-auto">
                  Let&apos;s collaborate and create something extraordinary. I&apos;m always excited to work on new challenges and bring innovative ideas to life.
                </p>
                <motion.a
                   href="#contact"
                   whileHover={{ 
                     scale: 1.05,
                     y: -2,
                     boxShadow: "0 0 40px rgba(59, 130, 246, 0.6), 0 0 80px rgba(139, 92, 246, 0.4), 0 10px 30px rgba(0, 0, 0, 0.3)"
                   }}
                   whileTap={{ scale: 0.95, y: 0 }}
                   className="group inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-blue-600 via-purple-600 to-violet-600 hover:from-cyan-500 hover:via-blue-600 hover:to-purple-600 text-white font-semibold rounded-full transition-all duration-300 shadow-lg text-base"
                 >
                   <motion.span 
                     className="text-sm"
                     whileHover={{ scale: 1.2, rotate: 10 }}
                     transition={{ duration: 0.2 }}
                   >
                     ✨
                   </motion.span>
                   Let&apos;s Collaborate
                 </motion.a>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  )
}