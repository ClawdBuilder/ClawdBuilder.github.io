'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Github, ChevronLeft, ChevronRight } from 'lucide-react'
// import Link from 'next/link'
import { OptimizedImage } from './optimized-image'

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  const [isAutoSliding, setIsAutoSliding] = useState(true)
  const autoSlideIntervalRef = useRef<NodeJS.Timeout | null>(null)

  const projects = [
    {
      title: 'AI-Powered Cloud Storage Platform',
      description: 'Scalable microservices-based cloud storage platform with AI-powered document analysis, secure authentication, and comprehensive observability stack',
      image: '/Screenshot.png',
      technologies: ['Java', 'Spring Boot', 'OAuth 2.0', 'JWT', 'Redis', 'SNS', 'SQS', 'AWS Rekognition', 'Gemini AI', 'Prometheus', 'Grafana', 'ELK Stack'],
      category: 'Full Stack',
      duration: 'Ongoing',
      status: 'In Development',
      githubUrl: 'https://github.com/SmartDrive-Platform',
      liveUrl: null,
      metrics: { uptime: '99.9%', 'cache-hit': '95%', 'response': '<100ms' },
      year: '2025',
      featured: true
    },
    {
      title: 'Deccan Herald Clone',
      description: 'Pixel-perfect recreation of the Deccan Herald news website featuring responsive design, news categorization, and modern web development practices',
      image: '/DH.jpg',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      category: 'Frontend',
      duration: '2 weeks',
      status: 'Completed',
      githubUrl: 'https://github.com/Dev-Mriganka/Deccan-Herald',
      liveUrl: 'https://deccan-herald.netlify.app',
      metrics: { pages: '5+', features: '6' },
      year: '2022'
    },
    {
      title: 'Lately.ai Clone',
      description: 'Frontend recreation of the AI-powered social media marketing platform with interactive components and modern UI/UX design patterns',
      image: '/lately.jpg',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      category: 'Frontend',
      duration: '2 weeks',
      status: 'Completed',
      githubUrl: 'https://github.com/Dev-Mriganka/Lately.ai',
      liveUrl: 'https://lately.netlify.app',
      metrics: { pages: '4+', features: '8' },
      year: '2022'
    },
    {
      title: 'Movie App (Hotstar Clone)',
      description: 'Frontend movie discovery application with search functionality, movie details, and Disney+ Hotstar-inspired interface design',
      image: '/HS.jpg',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Movie API'],
      category: 'Frontend',
      duration: '3 weeks',
      status: 'Completed',
      githubUrl: 'https://github.com/Dev-Mriganka/Movie-App-Hotstar-Clone',
      liveUrl: 'https://movie-app-hotstar.netlify.app',
      metrics: { api: 'Movie DB', features: '5' },
      year: '2022'
    },
    {
      title: 'Online Food Delivery System',
      description: 'Backend REST API system for food delivery with customer order management, restaurant operations, and comprehensive database design',
      image: '/Screenshot.png',
      technologies: ['Java', 'Spring Boot', 'MySQL', 'REST API'],
      category: 'Backend',
      duration: '1 month',
      status: 'Completed',
      githubUrl: 'https://github.com/Dev-Mriganka/Online-Food-Delivery-Syetem',
      liveUrl: 'https://drive.google.com/drive/folders/1Ps0JcOzmOt8kQXC_j4MD6MvlMTVUh4mK?usp=share_link',
      metrics: { endpoints: '15+', features: '10' },
      year: '2022',
      featured: true
    },
    {
      title: 'Course Monitoring System',
      description: 'Terminal-based Java application for educational platform management with faculty, course, and batch administration using JDBC',
      image: '/Student-Management-System.png',
      technologies: ['Java', 'JDBC', 'MySQL'],
      category: 'Backend',
      duration: '2 weeks',
      status: 'Completed',
      githubUrl: 'https://github.com/Dev-Mriganka/Course-Monitoring-System',
      liveUrl: null,
      metrics: { entities: '5+', operations: 'CRUD' },
      year: '2022'
    },
    {
      title: 'Portfolio Website V1',
      description: 'First personal portfolio website showcasing projects and skills with responsive design and clean, professional layout',
      image: '/Portfolio.jpg',
      technologies: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
      category: 'Frontend',
      duration: '1 week',
      status: 'Completed',
      githubUrl: 'https://github.com/Dev-Mriganka/Dev-Mriganka.github.io',
      liveUrl: 'https://dev-mriganka.github.io/',
      metrics: { sections: '6', responsive: 'Yes' },
      year: '2022'
    }
  ]

  const categories = ['All', 'Frontend', 'Backend', 'Full Stack']
  // Generate particles for background animation
  const [particles, setParticles] = useState<Array<{id: number, left: string, top: string, duration: number, delay: number}>>([]);
  
  useEffect(() => {
    // Use deterministic values to avoid hydration mismatch
    const seedValues = [
      { left: 63.789, top: 42.156, duration: 4.3, delay: 0.6 },
      { left: 19.234, top: 87.567, duration: 3.8, delay: 1.4 },
      { left: 84.567, top: 25.891, duration: 5.1, delay: 0.9 },
      { left: 37.891, top: 73.234, duration: 4.7, delay: 1.7 },
      { left: 76.123, top: 58.456, duration: 3.4, delay: 0.3 },
      { left: 52.456, top: 91.789, duration: 4.9, delay: 1.2 },
      { left: 98.789, top: 14.123, duration: 3.6, delay: 0.8 },
      { left: 41.234, top: 69.567, duration: 5.4, delay: 1.6 },
      { left: 67.567, top: 36.891, duration: 4.2, delay: 0.5 },
      { left: 23.891, top: 82.234, duration: 4.6, delay: 1.0 }
    ];
    
    setParticles(Array.from({ length: 50 }, (_, i) => {
      const baseIndex = i % seedValues.length;
      const seed = seedValues[baseIndex];
      const offset = Math.floor(i / seedValues.length) * 6.8;
      
      return {
        id: i,
        left: `${(seed.left + offset) % 100}%`,
        top: `${(seed.top + offset * 0.7) % 100}%`,
        duration: seed.duration + (i % 4) * 0.16,
        delay: seed.delay + (i % 7) * 0.05,
      };
    }));
  }, []);

  useEffect(() => {
    // Check scroll position after category change
    setTimeout(checkScrollPosition, 100)
  }, [selectedCategory])

  useEffect(() => {
    // Initial scroll position check
    setTimeout(checkScrollPosition, 500)
  }, [])

  // Auto-slide functionality
  useEffect(() => {
    if (isAutoSliding) {
      // Start interval
      autoSlideIntervalRef.current = setInterval(() => {
        const container = document.getElementById('projects-carousel')
        if (container) {
          const isAtEnd = container.scrollLeft >= container.scrollWidth - container.clientWidth - 10
          if (isAtEnd) {
            container.scrollTo({ left: 0, behavior: 'smooth' })
            setTimeout(checkScrollPosition, 800)
          } else {
            scrollRight()
          }
        }
      }, 4000)
      return () => {
        if (autoSlideIntervalRef.current) {
          clearInterval(autoSlideIntervalRef.current)
          autoSlideIntervalRef.current = null
        }
      }
    } else {
      // Stop interval
      if (autoSlideIntervalRef.current) {
        clearInterval(autoSlideIntervalRef.current)
        autoSlideIntervalRef.current = null
      }
    }
  }, [isAutoSliding])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (autoSlideIntervalRef.current) {
        clearInterval(autoSlideIntervalRef.current)
        autoSlideIntervalRef.current = null
      }
    }
  }, [])

  // Check scroll position to enable/disable arrows
  const checkScrollPosition = () => {
    const container = document.getElementById('projects-carousel')
    if (container) {
      setCanScrollLeft(container.scrollLeft > 0)
      setCanScrollRight(
        container.scrollLeft < container.scrollWidth - container.clientWidth - 10
      )
    }
  }

  // Scroll functions with improved smoothness
  const scrollLeft = () => {
    const container = document.getElementById('projects-carousel')
    if (container) {
      const cardWidth = window.innerWidth < 640 ? container.clientWidth : 
                      window.innerWidth < 768 ? 320 : 
                      window.innerWidth < 1024 ? 288 : 320
      const gap = 24
      container.scrollBy({ 
        left: -(cardWidth + gap), 
        behavior: 'smooth'
      })
    }
  }

  const scrollRight = () => {
    const container = document.getElementById('projects-carousel')
    if (container) {
      const cardWidth = window.innerWidth < 640 ? container.clientWidth : 
                      window.innerWidth < 768 ? 320 : 
                      window.innerWidth < 1024 ? 288 : 320
      const gap = 24
      container.scrollBy({ 
        left: cardWidth + gap, 
        behavior: 'smooth'
      })
    }
  }

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category)
  }

  return (
    <section id="projects" className="py-16 sm:py-20 bg-black relative overflow-hidden">
      {/* Animated Background Gradient matching other sections */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/10 to-cyan-900/20 animate-pulse" />
      
      {/* Subtle background elements */}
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
              Featured Projects
            </span>
          </h2>
          <p className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed mb-8" style={{color: '#E6EEF8'}}>
            A showcase of my recent work, demonstrating my skills in various technologies and domains.
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-[#7C3AED] to-[#F472B6] text-white shadow-lg shadow-purple-500/30'
                    : 'border border-slate-600/30 hover:border-purple-400/50'
                }`}
                style={selectedCategory === category ? {} : {color: '#E6EEF8', backgroundColor: 'rgba(12,18,22,0.52)'}}
              >
                {category}
              </button>
            ))}
          </div>

        {/* Projects Grid - Mobile Optimized */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {/* Carousel for all screen sizes */}
          <div className="relative">
            <style jsx>{`
               .scrollbar-hide {
                 -ms-overflow-style: none;
                 scrollbar-width: none;
               }
               .scrollbar-hide::-webkit-scrollbar {
                 display: none;
               }
               .card-hidden {
                 display: none;
               }
               .card-visible {
                 display: flex;
                 animation: fadeInScale 0.3s ease-out;
               }
               @keyframes fadeInScale {
                 from {
                   opacity: 0;
                   transform: scale(0.95);
                 }
                 to {
                   opacity: 1;
                   transform: scale(1);
                 }
               }
             `}</style>
             
             {/* Navigation Arrows */}
             <button 
               onClick={scrollLeft}
               disabled={!canScrollLeft}
               className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full shadow-lg transition-all duration-200 backdrop-blur-sm ${
                 canScrollLeft 
                   ? 'bg-gray-800/80 hover:bg-gray-700/90 text-white hover:scale-110' 
                   : 'bg-gray-900/50 text-gray-500 cursor-not-allowed'
               }`}
               aria-label="Previous projects"
             >
               <ChevronLeft size={20} />
             </button>
             
             <button 
               onClick={scrollRight}
               disabled={!canScrollRight}
               className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full shadow-lg transition-all duration-200 backdrop-blur-sm ${
                 canScrollRight 
                   ? 'bg-gray-800/80 hover:bg-gray-700/90 text-white hover:scale-110' 
                   : 'bg-gray-900/50 text-gray-500 cursor-not-allowed'
               }`}
               aria-label="Next projects"
             >
               <ChevronRight size={20} />
             </button>
             
             {/* Carousel Container */}
              <div 
                id="projects-carousel"
                className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide touch-pan-x scroll-smooth px-12"
                style={{
                  scrollBehavior: 'smooth',
                  transition: 'scroll 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
                }}
                onScroll={checkScrollPosition}
                onMouseEnter={() => setIsAutoSliding(false)}
                onMouseLeave={() => setIsAutoSliding(true)}
              >
              {projects.map((project, index) => {
                const filteredProjects = projects.filter(p => selectedCategory === 'All' || p.category === selectedCategory);
                const isVisible = filteredProjects.includes(project);
                return (
                  <div key={project.title} className={`flex-none w-[calc(100vw-3rem)] sm:w-80 md:w-[calc(50vw-3rem)] lg:w-[calc(33.333vw-2rem)] xl:w-80 snap-center ${isVisible ? 'card-visible' : 'card-hidden'}`}>
                    <ProjectCard project={project} index={index} />
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
        

        </motion.div>
      </div>
    </section>
  )
}

// Extracted ProjectCard component for reusability
interface ProjectItem {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  category: string;
  duration: string;
  status: string;
  githubUrl: string;
  liveUrl: string | null;
  metrics?: Record<string, string>;
  year: string;
  featured?: boolean;
}

const ProjectCard = ({ project, index }: { project: ProjectItem; index: number }) => {
  return (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, transform: 'translateY(20px)' }}
                  whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
                  transition={{ 
                    duration: 0.6, 
                    delay: index * 0.1,
                    ease: [0.25, 0.46, 0.45, 0.94]
                  }}
                  viewport={{ once: true }}
                  className={`group relative overflow-visible will-change-transform h-full min-h-[480px] flex flex-col glass-card-accent backdrop-blur-xl ${
                    project.category === 'Full Stack' ? 'cyan-hover' :
                    project.category === 'Backend' ? 'purple-hover' :
                    'blue-hover'
                  }`}
                  style={{
                    backgroundColor: 'rgba(12,18,22,0.52)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '16px',
                    willChange: 'transform',
                    transition: 'transform 0.25s ease, box-shadow 0.25s ease, backdrop-filter 0.25s ease',
                    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2), 0 0 8px rgba(255, 255, 255, 0.05)'
                  }}
                  animate={{
                    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2), 0 0 8px rgba(255, 255, 255, 0.05)'
                  }}
                  whileHover={{
                    y: -6,
                    scale: 1.02,
                    backdropFilter: 'blur(4px)',
                    boxShadow: '0 6px 20px rgba(0, 0, 0, 0.3), 0 0 30px rgba(0,150,255,0.3), 0 0 60px rgba(150,0,255,0.2)',
                    transition: { duration: 0.18, ease: 'easeOut' }
                  }}
                >
                  {/* Small accent bar instead of large gradient overlay */}
                  <div className={`absolute top-0 left-0 w-full h-1 rounded-t-2xl transition-all duration-300 ${
                    project.category === 'Full Stack' ? 'bg-gradient-to-r from-cyan-400 to-blue-400' :
                    project.category === 'Backend' ? 'bg-gradient-to-r from-purple-400 to-pink-400' :
                    project.category === 'Frontend' ? 'bg-gradient-to-r from-blue-400 to-indigo-400' :
                    'bg-gradient-to-r from-blue-400 to-indigo-400'
                  } opacity-60 group-hover:opacity-100 group-hover:h-2`} />
                  
                {/* Card Content */}
                <div className="relative overflow-hidden flex-1 flex flex-col">
                  <div className="relative overflow-hidden">
                    <OptimizedImage
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover rounded-t-2xl transition-transform duration-300 ease-out will-change-transform group-hover:scale-110"
                    priority={index < 3} // Prioritize first 3 images
                    enableHoverPreload={true} // Enable full image preloading on hover
                    sizes="(max-width: 768px) 90vw, 30vw"
                  />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    {/* Type Badge - Top Left */}
                    <div className="absolute top-4 left-4">
                      <div className="pill-container">
                        <div className={`pill-bg ${
                          project.category === 'Frontend' ? 'pill-bg-featured' : ''
                        }`} />
                        <span className={`pill pill-text-white ${
                          project.category === 'Full Stack' ? 'pill-hover-cyan' :
                          project.category === 'Backend' ? 'pill-hover-purple' :
                          project.category === 'Frontend' ? 'pill-hover-blue' :
                          'pill-hover-cyan'
                        }`}>
                          {project.category}
                        </span>
                      </div>
                    </div>
                    
                    {/* Year Badge - Top Right */}
                    <div className="absolute top-4 right-4">
                      <div className="pill-container">
                        <div className="pill-bg" />
                        <span className="pill pill-text-white pill-hover-cyan">
                          {project.year}
                        </span>
                      </div>
                    </div>
                    
                    {/* Featured Badge - Bottom Right of Image */}
                    {project.featured && (
                      <div className="absolute bottom-4 right-4">
                        <div className="pill-container">
                          <div className="pill-bg pill-bg-featured" />
                          <span className="pill pill-text-yellow pill-hover-yellow animate-pulse font-bold">
                            ⭐ Featured
                          </span>
                        </div>
                      </div>
                    )}
                    
                    {/* New Minimal Hover Overlay */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out">
                      {/* Soft gradient overlay: top transparent → bottom dark glass */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                      
                      {/* Optional minimal detail - GitHub icon in bottom right */}
                      <div className="absolute bottom-4 right-4">
                        <div className="flex items-center space-x-2">
                          {project.github && (
                            <a href={project.github} target="_blank" rel="noopener noreferrer" 
                               className="p-2 bg-black/30 backdrop-blur-sm rounded-full border border-white/20 hover:bg-black/50 transition-all duration-200">
                              <Github className="w-4 h-4 text-white" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>

                  </div>

                  <div className="p-6 pb-3 relative group flex-1 text-left">
                    <h3 className="text-lg font-semibold text-white mb-3 transition-colors duration-300 leading-tight">
                      {project.title}
                    </h3>
                    <div className="mb-3 flex justify-start">
                      <span className={`inline-flex items-center px-2.5 py-1 text-xs font-medium rounded-full backdrop-blur-md border border-white/20 transition-all duration-200 ease-out hover:scale-105 ${
                        project.status === 'Completed' || project.status === 'Live' ? 
                          'bg-black/50 text-green-300 hover:border-green-300/60 hover:shadow-lg hover:shadow-green-400/30' :
                        project.status === 'In Development' || project.status === 'In Progress' ?
                          'bg-black/50 text-yellow-300 hover:border-yellow-300/60 hover:shadow-lg hover:shadow-yellow-400/30' :
                          'bg-black/50 text-blue-300 hover:border-blue-300/60 hover:shadow-lg hover:shadow-blue-400/30'
                      }`} style={{boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.2), 0 2px 8px rgba(0,0,0,0.2), 0 0 15px rgba(255,255,255,0.08)'}}>
                        {project.status}
                      </span>
                    </div>
                    <p className="mb-4 leading-relaxed text-sm line-clamp-2 text-left" style={{color: '#E6EEF8'}}>
                      {project.description}
                    </p>

                    {/* Simplified Tech Tags - Show only top 3 */}
                    <div className="mb-4">
                      <div className="flex flex-wrap gap-2 justify-start">
                        {project.technologies.slice(0, 3).map((tech: string) => (
                          <div key={tech} className="pill-container">
                            <div className="pill-bg" />
                            <span className={`pill ${
                               project.category === 'Full Stack' ? 'pill-text-cyan pill-hover-cyan' :
                               project.category === 'Backend' ? 'pill-text-purple pill-hover-purple' :
                               project.category === 'Frontend' ? 'pill-text-blue pill-hover-blue' :
                               'pill-text-cyan pill-hover-cyan'
                             }`}>
                              {tech}
                            </span>
                          </div>
                        ))}
                        {project.technologies.length > 3 && (
                          <div className="pill-container">
                            <div className="pill-bg" />
                            <span className="pill pill-text-white">
                              +{project.technologies.length - 3}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                  </div>
                  
                  {/* Glass Blur Divider */}
                  <div className="relative mt-auto">
                    <div className="h-px bg-gradient-to-r from-transparent via-white/30 to-transparent backdrop-blur-sm mx-6"></div>
                    <div className="absolute inset-0 h-px bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent blur-sm mx-6"></div>
                  </div>
                  
                  {/* Fixed Card Footer with Small Pill CTA Buttons */}
                  <div className="relative z-45 px-6 pb-4 pt-4 flex gap-3 justify-start">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-full bg-slate-800/60 text-slate-300 border border-slate-600/40 hover:bg-slate-700/70 hover:text-white hover:border-slate-500/60 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300 ease-out backdrop-blur-sm will-change-transform"
                    >
                      <Github size={12} />
                      <span>Code</span>
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-full text-white transition-all duration-300 ease-out backdrop-blur-sm will-change-transform hover:shadow-lg ${
                          project.category === 'Full Stack' ? 'bg-gradient-to-r from-cyan-500/70 to-blue-500/70 hover:from-cyan-400/80 hover:to-blue-400/80 hover:shadow-cyan-500/30' :
                          project.category === 'Backend' ? 'bg-gradient-to-r from-purple-500/70 to-pink-500/70 hover:from-purple-400/80 hover:to-pink-400/80 hover:shadow-purple-500/30' :
                          'bg-gradient-to-r from-blue-500/70 to-indigo-500/70 hover:from-blue-400/80 hover:to-indigo-400/80 hover:shadow-blue-500/30'
                        }`}
                      >
                        <ExternalLink size={12} />
                        <span>Live</span>
                      </a>
                    )}
                  </div>
                </div>


                </motion.div>
  );
};