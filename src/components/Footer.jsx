export default function Footer() {
  const year = new Date().getFullYear()

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="border-t border-gray-200 dark:border-white/5 bg-white dark:bg-surface-900 relative overflow-hidden">
      {/* Orb */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-32 
                      bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 relative">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-accent flex items-center justify-center">
              <span className="font-display font-bold text-surface-900 text-lg">S</span>
            </div>
            <div>
              <div className="font-display font-semibold text-gray-900 dark:text-white">Sangam Kumar Gupt</div>
              <div className="text-xs text-gray-500 dark:text-gray-500 font-mono">AI/ML Engineer</div>
            </div>
          </div>

          {/* Links */}
          <div className="flex items-center gap-2">
            {[
              { label: 'About', href: '#about' },
              { label: 'Projects', href: '#projects' },
              { label: 'Skills', href: '#skills' },
              { label: 'Contact', href: '#contact' },
            ].map(link => (
              <a
                key={link.label}
                href={link.href}
                className="px-3 py-1.5 text-xs font-mono text-gray-500 dark:text-gray-500 
                           hover:text-accent transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Social */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/sangam962895"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl border border-gray-200 dark:border-white/10 
                         flex items-center justify-center text-gray-500 dark:text-gray-400
                         hover:border-accent hover:text-accent transition-all duration-200"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/sangam-kumar-gupt-b769b4255/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl border border-gray-200 dark:border-white/10 
                         flex items-center justify-center text-gray-500 dark:text-gray-400
                         hover:border-accent hover:text-accent transition-all duration-200"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=info.sangamgupta@gmail.com&su=Portfolio%20Inquiry&body=Hi%20Sangam,%0A%0AI%20found%20your%20portfolio%20and%20would%20like%20to%20connect."
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl border border-gray-200 dark:border-white/10 
                         flex items-center justify-center text-gray-500 dark:text-gray-400
                         hover:border-accent hover:text-accent transition-all duration-200"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </a>

            {/* Scroll to top */}
            <button
              onClick={scrollToTop}
              className="w-9 h-9 rounded-xl bg-accent/10 border border-accent/20
                         flex items-center justify-center text-accent ml-2
                         hover:bg-accent/20 transition-all duration-200 hover:-translate-y-0.5"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            </button>
          </div>
        </div>

        {/* Bottom row */}
        <div className="section-divider my-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono text-gray-400 dark:text-gray-600">
          <span>© {year} Sangam Kumar Gupt. All rights reserved.</span>
          <span className="flex items-center gap-1.5">
            Built with
            <span className="text-red-400">♥</span>
            using React + Tailwind CSS
          </span>
        </div>
      </div>
    </footer>
  )
}
