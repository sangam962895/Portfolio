export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="reveal">
          <p className="font-mono text-accent text-sm mb-2">01. about me</p>
          <h2 className="section-title mb-12">
            The Mind Behind the <span className="text-accent">Models</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Text block */}
          <div className="lg:col-span-3 space-y-5 reveal delay-100">
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
              I'm a final-year <span className="text-gray-900 dark:text-white font-semibold">B.Tech CSE (Data Science)</span> student 
              at Noida Institute of Engineering and Technology, with a deep passion for building AI systems 
              that solve real-world problems.
            </p>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              My work spans across <span className="text-accent font-medium">Generative AI</span>, 
              <span className="text-accent font-medium"> RAG pipelines</span>, and 
              <span className="text-accent font-medium"> Transfer Learning</span>. I've built end-to-end 
              applications from a plant disease detector with 95%+ accuracy to an intelligent YouTube Q&A 
              chrome extension — all designed with production-grade architecture in mind.
            </p>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              I believe great AI engineering isn't just about training models — it's about designing 
              intelligent pipelines, intuitive interfaces, and scalable systems that deliver measurable impact. 
              I thrive at the intersection of research and real-world deployment.
            </p>

            <div className="pt-4 flex flex-wrap gap-3">
              {[
                '🤖 Generative AI',
                '🔍 RAG Pipelines',
                '🧠 Transfer Learning',
                '🐍 Python Expert',
                '⚡ FastAPI',
                '📊 Data Science',
              ].map(tag => (
                <span key={tag} className="px-4 py-2 rounded-full bg-gray-100 dark:bg-surface-700 
                                            text-gray-700 dark:text-gray-300 text-sm font-medium border 
                                            border-gray-200 dark:border-white/10">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Info cards */}
          <div className="lg:col-span-2 space-y-4 reveal delay-200">
            {/* Education card */}
            <div className="glass-card-light p-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  </svg>
                </div>
                <div>
                  <div className="font-display font-semibold text-gray-900 dark:text-white text-sm">B.Tech CSE (Data Science)</div>
                  <div className="text-gray-500 dark:text-gray-400 text-xs mt-0.5">NIET, Greater Noida • 2022–Present</div>
                </div>
              </div>
            </div>

            {/* Location */}
            <div className="glass-card-light p-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <div className="font-display font-semibold text-gray-900 dark:text-white text-sm">Greater Noida, UP</div>
                  <div className="text-gray-500 dark:text-gray-400 text-xs mt-0.5">India • Open to remote</div>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="glass-card-light p-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <div className="font-display font-semibold text-gray-900 dark:text-white text-sm">info.sangamgupta@gmail.com</div>
                  <a href="https://mail.google.com/mail/?view=cm&fs=1&to=info.sangamgupta@gmail.com&su=Portfolio%20Inquiry&body=Hi%20Sangam,%0A%0AI%20found%20your%20portfolio%20and%20would%20like%20to%20connect." target="_blank" rel="noopener noreferrer" className="text-accent text-xs mt-0.5 hover:underline">Send email →</a>
                </div>
              </div>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Projects Built', value: '3+' },
                { label: 'Certifications', value: '3' },
                { label: 'Internships', value: '1' },
                { label: 'Accuracy Achieved', value: '95%+' },
              ].map(s => (
                <div key={s.label} className="glass-card-light p-4 text-center">
                  <div className="font-display text-xl font-bold text-accent">{s.value}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-500 mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
