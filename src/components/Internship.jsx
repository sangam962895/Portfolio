export default function Internship() {
  return (
    <section id="internship" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="reveal text-center mb-16">
          <p className="font-mono text-accent text-sm mb-2">03. experience</p>
          <h2 className="section-title">
            Internship <span className="text-accent">Experience</span>
          </h2>
        </div>

        <div className="max-w-3xl mx-auto reveal delay-100">
          <div className="glass-card-light p-8 rounded-2xl relative overflow-hidden group 
                          hover:-translate-y-1 transition-transform duration-300">
            {/* Accent bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent to-cyan-400 rounded-t-2xl" />

            {/* Background decoration */}
            <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full 
                            bg-accent/5 group-hover:bg-accent/10 transition-colors duration-300" />

            <div className="relative">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                <div className="flex items-start gap-4">
                  {/* Logo placeholder */}
                  <div className="w-14 h-14 rounded-2xl bg-accent/10 border border-accent/20 
                                  flex items-center justify-center flex-shrink-0">
                    <span className="font-display text-xl font-bold text-accent">SB</span>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white">
                      AI/ML Intern
                    </h3>
                    <p className="text-accent font-mono text-sm">SmartBridge</p>
                    <p className="text-gray-500 dark:text-gray-500 text-xs mt-1">Virtual Internship</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-start">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  <span className="font-mono text-sm text-gray-500 dark:text-gray-400">Jan 2026 – Mar 2026</span>
                </div>
              </div>

              {/* Responsibilities */}
              <div className="space-y-3 mb-6">
                {[
                  {
                    icon: '📊',
                    title: 'Data Handling & Model Building',
                    desc: 'Completed structured training in AI/ML concepts including data preprocessing, feature engineering, and model building with real-world datasets.',
                  },
                  {
                    icon: '🧪',
                    title: 'Hands-On Practical Training',
                    desc: 'Gained exposure through guided sessions, practical demonstrations, and project-based learning on industry-relevant problems.',
                  },
                  {
                    icon: '🌿',
                    title: 'Capstone Project – PlantCareAI',
                    desc: 'Developed and deployed PlantCareAI as the internship capstone using Transfer Learning and Gemini Pro. Built an end-to-end pipeline from image preprocessing to treatment generation.',
                  },
                  {
                    icon: '🚀',
                    title: 'Applied CNN Inference Pipeline',
                    desc: 'Applied image preprocessing, CNN inference, and treatment generation pipelines to solve a real agricultural problem at scale.',
                  },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-gray-50 dark:bg-surface-700/50
                                           border border-gray-100 dark:border-white/5">
                    <span className="text-xl flex-shrink-0">{item.icon}</span>
                    <div>
                      <div className="font-semibold text-gray-900 dark:text-white text-sm font-display">{item.title}</div>
                      <div className="text-gray-500 dark:text-gray-400 text-xs mt-0.5 leading-relaxed">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Tech used */}
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-500 font-mono mb-2">Technologies used:</p>
                <div className="flex flex-wrap gap-2">
                  {['Python', 'TensorFlow', 'Keras', 'Transfer Learning', 'Flask', 'Google Gemini Pro', 'CNN', 'NumPy'].map(t => (
                    <span key={t} className="skill-tag">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
