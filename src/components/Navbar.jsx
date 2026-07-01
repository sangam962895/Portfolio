import { useState, useEffect } from 'react'

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#internship' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ darkMode, setDarkMode }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNav = (href) => {
    setActive(href)
    setMobileOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/90 dark:bg-surface-900/90 backdrop-blur-xl border-b border-gray-200/50 dark:border-white/5 py-3' 
          : 'py-5'
      }`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group" onClick={() => window.scrollTo({top:0,behavior:'smooth'})}>
            <div className="w-9 h-9 rounded-lg bg-accent flex items-center justify-center 
                            group-hover:shadow-lg group-hover:shadow-accent/40 transition-all duration-300">
              <span className="font-display font-bold text-surface-900 text-lg">S</span>
            </div>
            <span className="font-display font-semibold text-gray-900 dark:text-white hidden sm:block">
              Sangam<span className="text-accent">.</span>
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map(item => (
              <button
                key={item.href}
                onClick={() => handleNav(item.href)}
                className={`nav-link ${active === item.href ? 'text-accent' : ''}`}
              >
                {item.label}
                {active === item.href && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-accent rounded-full" />
                )}
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Theme toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="w-10 h-10 rounded-xl border border-gray-200 dark:border-white/10 
                         flex items-center justify-center text-gray-600 dark:text-gray-400 
                         hover:border-accent hover:text-accent transition-all duration-200
                         bg-gray-50 dark:bg-surface-800"
              title="Toggle theme"
            >
              {darkMode ? (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>

            {/* Hire me button */}
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); handleNav('#contact') }}
              className="hidden sm:flex btn-primary py-2 px-4 text-xs"
            >
              Let's Connect
            </a>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden w-10 h-10 rounded-xl border border-gray-200 dark:border-white/10 
                         flex flex-col items-center justify-center gap-1.5
                         bg-gray-50 dark:bg-surface-800"
            >
              <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div className={`md:hidden transition-all duration-300 overflow-hidden ${mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="px-4 pt-2 pb-4 border-t border-gray-200/50 dark:border-white/5 mt-3 
                          bg-white/95 dark:bg-surface-900/95 backdrop-blur-xl">
            {navItems.map(item => (
              <button
                key={item.href}
                onClick={() => handleNav(item.href)}
                className="block w-full text-left py-3 px-4 text-gray-700 dark:text-gray-300 
                           hover:text-accent font-display font-medium text-sm rounded-xl
                           hover:bg-accent/5 transition-all duration-200"
              >
                {item.label}
              </button>
            ))}
            <div className="pt-2 border-t border-gray-200/50 dark:border-white/5 mt-2">
              <a href="#contact" onClick={(e) => { e.preventDefault(); handleNav('#contact') }} 
                 className="btn-primary w-full justify-center mt-2">
                Let's Connect
              </a>
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}
