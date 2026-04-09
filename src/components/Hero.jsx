import { useState, useEffect } from 'react'

const titles = ['AI/ML Engineer', 'Generative AI Developer', 'Deep Learning Enthusiast', 'RAG Pipeline Builder']

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [typing, setTyping] = useState(true)

  useEffect(() => {
    let timeout
    const current = titles[titleIndex]
    if (typing) {
      if (displayed.length < current.length) {
        timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60)
      } else {
        timeout = setTimeout(() => setTyping(false), 2000)
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 30)
      } else {
        setTitleIndex((i) => (i + 1) % titles.length)
        setTyping(true)
      }
    }
    return () => clearTimeout(timeout)
  }, [displayed, typing, titleIndex])

  return (
    <section id="hero" className="min-h-screen relative flex items-center grid-bg overflow-hidden">
      {/* Orbs */}
      <div className="orb orb-1 absolute" />
      <div className="orb orb-2 absolute" />

      {/* Decorative elements */}
      <div className="absolute top-32 left-8 w-px h-32 bg-gradient-to-b from-transparent via-accent/30 to-transparent hidden lg:block" />
      <div className="absolute bottom-32 right-8 w-32 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent hidden lg:block" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-24 pb-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left: Content */}
          <div className="order-2 lg:order-1">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full 
                            bg-accent/10 border border-accent/20 mb-6 animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-accent badge-pulse relative" />
              <span className="text-accent text-sm font-mono">Available for opportunities</span>
            </div>

            {/* Name */}
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-none mb-4 animate-slide-up">
              Sangam
              <br />
              <span className="text-accent">Kumar</span>
              <br />
              Gupta
            </h1>

            {/* Typing title */}
            <div className="flex items-center gap-2 mb-4 h-8" style={{ animationDelay: '0.2s' }}>
              <span className="text-gray-500 dark:text-gray-400 font-mono text-sm">&gt;</span>
              <span className="font-mono text-accent text-lg font-medium">
                {displayed}
                <span className="cursor-blink text-accent">|</span>
              </span>
            </div>

            {/* Tagline */}
            <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-8 max-w-lg animate-slide-up" 
               style={{ animationDelay: '0.3s' }}>
              Building intelligent systems using{' '}
              <span className="text-gray-900 dark:text-white font-medium">Machine Learning</span>,{' '}
              <span className="text-gray-900 dark:text-white font-medium">Deep Learning</span>, and{' '}
              <span className="text-accent font-medium">Generative AI</span>.
            </p>

            {/* Stats */}
            <div className="flex gap-8 mb-8">
              {[
                { value: '3+', label: 'AI Projects' },
                { value: '95%+', label: 'Model Accuracy' },
                { value: '40+', label: 'Disease Classes' },
              ].map(stat => (
                <div key={stat.label}>
                  <div className="font-display text-2xl font-bold text-accent">{stat.value}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-500 font-mono">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-3 mb-6">
              {/* Download Resume */}
              <a
                href="/Sangam_Kumar_Resume.pdf"
                download="Sangam_Kumar_Resume.pdf"
                className="btn-primary"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download CV
              </a>

              {/* View Resume */}
              <a
                href="/Sangam_Kumar_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                View Resume
              </a>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-4">
              <a
                href="https://github.com/sangam962895"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                </svg>
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/sangam-kumar-gupt-b769b4255/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                LinkedIn
              </a>

              {/* Scroll down */}
              <button
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="ml-2 flex items-center gap-2 text-sm text-gray-500 dark:text-gray-500 
                           hover:text-accent transition-colors group"
              >
                <span className="font-mono text-xs">See Projects</span>
                <svg className="w-4 h-4 group-hover:translate-y-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Right: Photo */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative">
              {/* Glow ring */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-accent/30 via-transparent to-cyan-500/20 
                              animate-glow blur-xl scale-110" />
              
              {/* Decorative border */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-accent/40 to-cyan-500/20 blur-sm" />
              
              {/* Photo container */}
              <div className="relative w-72 h-80 sm:w-80 sm:h-96 rounded-3xl overflow-hidden border border-accent/20
                              shadow-2xl shadow-accent/10 animate-float">
                <img
                  src="/sangam.jpg"
                  alt="Sangam Kumar Gupta"
                  className="w-full h-full object-cover object-top"
                />
                {/* Overlay gradient at bottom */}
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-surface-900/80 to-transparent" />
                
                {/* Name overlay */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-surface-900/80 backdrop-blur-sm rounded-xl px-3 py-2 border border-white/10">
                    <div className="font-display font-semibold text-white text-sm">Sangam Kumar Gupta</div>
                    <div className="text-accent text-xs font-mono">AI/ML Engineer</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-white dark:from-surface-900 to-transparent" />
    </section>
  )
}
