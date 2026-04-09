const certifications = [
  {
    title: 'AI/ML Virtual Internship',
    issuer: 'SmartBridge',
    date: 'Mar 2026',
    icon: '🤖',
    color: '#00D4AA',
    description: 'Completed structured AI/ML training with hands-on projects including capstone deployment.',
    badge: 'Internship Certificate',
  },
  {
    title: 'Data Analysis with Pandas & Python',
    issuer: 'Infosys Springboard',
    date: 'Oct 2024',
    icon: '📊',
    color: '#0099FF',
    description: 'Advanced data manipulation, analysis, and visualization using Pandas and Python ecosystem.',
    badge: 'Professional Certificate',
  },
  {
    title: 'What is Data Science',
    issuer: 'IBM',
    date: 'May 2023',
    icon: '🔬',
    color: '#8B5CF6',
    description: 'Foundational certification from IBM covering Data Science concepts, tools, and methodologies.',
    badge: 'IBM Certificate',
  },
]

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="reveal text-center mb-16">
          <p className="font-mono text-accent text-sm mb-2">05. achievements</p>
          <h2 className="section-title">
            Certifications & <span className="text-accent">Credentials</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {certifications.map((cert, i) => (
            <div
              key={cert.title}
              className={`reveal delay-${(i + 1) * 100} glass-card-light p-6 rounded-2xl
                          hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden`}
            >
              {/* Top accent */}
              <div
                className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
                style={{ background: `linear-gradient(90deg, ${cert.color}, transparent)` }}
              />

              {/* Badge pill */}
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono mb-4"
                   style={{ background: cert.color + '15', color: cert.color, border: `1px solid ${cert.color}30` }}>
                {cert.badge}
              </div>

              {/* Icon */}
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 text-2xl
                              group-hover:scale-110 transition-transform duration-300"
                   style={{ background: cert.color + '15', border: `1px solid ${cert.color}25` }}>
                {cert.icon}
              </div>

              <h3 className="font-display font-bold text-gray-900 dark:text-white text-base mb-1 leading-snug">
                {cert.title}
              </h3>

              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-sm font-medium" style={{ color: cert.color }}>
                  {cert.issuer}
                </span>
                <span className="text-xs text-gray-400 dark:text-gray-500 font-mono">{cert.date}</span>
              </div>

              <p className="text-gray-500 dark:text-gray-400 text-xs leading-relaxed">
                {cert.description}
              </p>

              {/* Verified badge */}
              <div className="flex items-center gap-1.5 mt-4 pt-4 border-t border-gray-200 dark:border-white/5">
                <svg className="w-3.5 h-3.5 text-accent" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-xs text-accent font-mono">Verified Certificate</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
