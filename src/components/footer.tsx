'use client'

import { Github, Linkedin, Mail, Heart } from 'lucide-react'
import Link from 'next/link'

export function Footer() {
  const socialLinks = [
    {
      name: 'GitHub',
      href: 'https://github.com/Dev-Mriganka',
      icon: Github,
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/dev-mriganka/',
      icon: Linkedin,
    },
    {
      name: 'Email',
      href: 'mailto:mrigankamondal10@gmail.com',
      icon: Mail,
    },
  ]

  return (
    <footer className="relative backdrop-blur-xl border-t border-slate-700/50" style={{backgroundColor: 'rgba(12,18,22,0.52)'}}>
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-pink-500/5 to-cyan-500/5" />
      
      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* Social Links */}
          <div className="flex space-x-6 mb-4 md:mb-0">
            {socialLinks.map((link) => {
              const Icon = link.icon
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${link.name} profile`}
                  className="group relative p-2 rounded-lg border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20 focus-ring" style={{backgroundColor: 'rgba(12,18,22,0.52)'}}
                >
                  <Icon 
                    size={20} 
                    className="text-slate-200 transition-colors duration-300" 
                  />
                  <span className="sr-only">{link.name}</span>
                  
                  {/* Hover effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </Link>
              )
            })}
          </div>

          {/* Copyright */}
          <div className="flex items-center text-sm text-slate-200">
            <span>© 2025 Mriganka Mondal. Made with</span>
            <Heart size={16} className="mx-1 text-red-500 animate-pulse" />
            <span>and Next.js</span>
          </div>
        </div>
        
        {/* Additional footer content */}
        <div className="mt-6 pt-6 border-t border-slate-700/50 text-center">
          <p className="text-sm text-slate-400">
            Building the future, one line of code at a time.
          </p>
        </div>
      </div>
    </footer>
  )
}