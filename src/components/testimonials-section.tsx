'use client'

import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import { useMemo } from 'react'
import { SectionSeparator } from './section-separator'

export function TestimonialsSection() {
  // Generate particles for background animation matching projects section
  const particles = useMemo(() => {
    // Use deterministic values to avoid hydration mismatch
    const seedValues = [
      { left: 24.988, top: 75.874, duration: 5.2, delay: 0.8 },
      { left: 12.446, top: 88.059, duration: 4.1, delay: 1.3 },
      { left: 92.961, top: 97.194, duration: 6.7, delay: 0.2 },
      { left: 95.284, top: 35.400, duration: 3.9, delay: 1.8 },
      { left: 56.975, top: 88.634, duration: 5.8, delay: 0.5 },
      { left: 35.717, top: 94.695, duration: 4.5, delay: 1.1 },
      { left: 78.234, top: 23.456, duration: 6.2, delay: 0.9 },
      { left: 15.678, top: 67.890, duration: 4.8, delay: 1.5 },
      { left: 89.012, top: 45.123, duration: 5.5, delay: 0.3 },
      { left: 43.567, top: 78.901, duration: 3.7, delay: 1.7 }
    ];
    
    return Array.from({ length: 50 }, (_, i) => {
      const baseIndex = i % seedValues.length;
      const seed = seedValues[baseIndex];
      const offset = Math.floor(i / seedValues.length) * 7.3; // Deterministic offset
      
      return {
        id: i,
        left: `${(seed.left + offset) % 100}%`,
        top: `${(seed.top + offset * 0.7) % 100}%`,
        duration: seed.duration + (i % 3) * 0.2,
        delay: seed.delay + (i % 5) * 0.1,
      };
    });
  }, [])

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      role: 'Tech Lead',
      company: 'TechCorp Solutions',
      content: 'Mriganka delivered exceptional microservices architecture that improved our system performance by 40%. His expertise in Java and Spring Boot is outstanding.',
      rating: 5,
      image: '/api/placeholder/60/60'
    },
    {
      name: 'Priya Sharma',
      role: 'Product Manager',
      company: 'InnovateTech',
      content: 'Working with Mriganka was a great experience. He understood our requirements perfectly and delivered a robust backend solution ahead of schedule.',
      rating: 5,
      image: '/api/placeholder/60/60'
    },
    {
      name: 'David Chen',
      role: 'CTO',
      company: 'StartupXYZ',
      content: 'Mriganka\'s optimization work reduced our query execution time by 30%. His attention to detail and problem-solving skills are remarkable.',
      rating: 5,
      image: '/api/placeholder/60/60'
    },
    {
      name: 'Sarah Johnson',
      role: 'Senior Developer',
      company: 'CloudTech Inc.',
      content: 'Excellent work on the automated recovery mechanisms. Mriganka\'s solution cut our manual intervention by 80%. Highly recommended!',
      rating: 5,
      image: '/api/placeholder/60/60'
    },
    {
      name: 'Amit Patel',
      role: 'Engineering Manager',
      company: 'DataFlow Systems',
      content: 'Mriganka is a talented backend developer with deep knowledge of distributed systems. His microservices implementation was flawless.',
      rating: 5,
      image: '/api/placeholder/60/60'
    },
    {
      name: 'Lisa Wong',
      role: 'Technical Architect',
      company: 'ScaleTech',
      content: 'Professional, reliable, and skilled. Mriganka delivered a high-quality solution that exceeded our expectations. Will definitely work with him again.',
      rating: 5,
      image: '/api/placeholder/60/60'
    }
  ]

  return (
    <section id="testimonials" className="py-16 sm:py-20 bg-black relative overflow-hidden">
      {/* Animated Background Gradient matching projects section */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/10 to-cyan-900/20 animate-pulse" />
      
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
      

      
      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
            <span className="bg-gradient-to-r from-[#06B6D4] to-[#06B6D4] bg-clip-text text-transparent">
              Recommendations
            </span>
          </h2>
          <p className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed" style={{color: '#E6EEF8'}}>
            What colleagues and supervisors say about working with me
          </p>
        </motion.div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
               key={testimonial.name}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.6, delay: index * 0.1 }}
               viewport={{ once: true }}
               className="group relative glass-card-accent stagger-hover transition-all duration-300 p-6 rounded-2xl backdrop-blur-sm break-inside-avoid mb-6 inline-block w-full"
               style={{backgroundColor: 'rgba(12,18,22,0.52)'}}
             >
               {/* Quote Icon */}
               <div className="absolute top-3 right-3 w-8 h-8 bg-cyan-500/10 rounded-full flex items-center justify-center">
                 <Quote className="text-cyan-400" size={16} />
               </div>
 
               {/* Author - Compact */}
               <div className="flex items-center mb-3">
                 <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold mr-3 shadow-lg transition-all duration-300 group-hover:scale-105">
                   {testimonial.name.split(' ').map(n => n[0]).join('')}
                 </div>
                 <div className="flex-1">
                   <h4 className="text-base font-bold text-white group-hover:text-purple-400 transition-colors duration-300">
                     {testimonial.name}
                   </h4>
                   <p className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent font-semibold text-sm">
                     {testimonial.role}
                   </p>
                   <p className="text-slate-400 text-xs font-light">
                     {testimonial.company}
                   </p>
                 </div>
               </div>
 
               {/* Content - Compact */}
               <blockquote className="italic leading-snug text-sm text-white/80">
                 &quot;{index % 3 === 0 
                   ? testimonial.content.length > 180 ? `${testimonial.content.substring(0, 180)}...` : testimonial.content
                   : index % 3 === 1
                   ? testimonial.content.length > 120 ? `${testimonial.content.substring(0, 120)}...` : testimonial.content
                   : testimonial.content.length > 150 ? `${testimonial.content.substring(0, 150)}...` : testimonial.content
                 }&quot;
               </blockquote>
             </motion.div>
          ))}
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
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/60 to-transparent" />

            {/* Enhanced animated particles background */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-purple-400/40 rounded-full animate-pulse" />
              <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-blue-400/50 rounded-full animate-pulse delay-1000" />
              <div className="absolute bottom-1/4 left-3/4 w-1.5 h-1.5 bg-cyan-400/40 rounded-full animate-pulse delay-500" />
              <div className="absolute top-1/2 left-1/6 w-0.5 h-0.5 bg-violet-400/30 rounded-full animate-pulse delay-200" />
              <div className="absolute bottom-1/3 right-1/3 w-1 h-1 bg-teal-400/25 rounded-full animate-pulse delay-800" />
              <div className="absolute top-1/6 right-1/2 w-0.5 h-0.5 bg-indigo-400/35 rounded-full animate-pulse delay-400" />
            </div>

            {/* Glassmorphic background with refined glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/8 via-purple-600/4 to-teal-600/8 backdrop-blur-lg" />
            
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
                   Start Your Project
                 </motion.a>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
      

    </section>
  )
}