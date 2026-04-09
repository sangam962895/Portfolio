const skillCategories = [
  {
    label: 'Languages',
    icon: '{ }',
    color: '#00D4AA',
    skills: ['Python', 'SQL', 'JavaScript'],
  },
  {
    label: 'AI / ML',
    icon: '🧠',
    color: '#0099FF',
    skills: ['TensorFlow', 'Keras', 'NLP', 'RAG', 'Transfer Learning', 'Prompt Engineering', 'CNNs'],
  },
  {
    label: 'Frameworks',
    icon: '⚡',
    color: '#FF6B6B',
    skills: ['FastAPI', 'Flask', 'Streamlit', 'LangChain'],
  },
  {
    label: 'Databases & Search',
    icon: '🗄️',
    color: '#F59E0B',
    skills: ['FAISS', 'ChromaDB'],
  },
  {
    label: 'APIs & Services',
    icon: '🔌',
    color: '#8B5CF6',
    skills: ['Google Gemini API', 'Groq API'],
  },
  {
    label: 'Tools & Platforms',
    icon: '🛠️',
    color: '#EC4899',
    skills: ['Git', 'GitHub', 'Jupyter Notebook', 'NumPy', 'Docker'],
  },
]


export default function Skills() {
  return (
    <section id="skills" className="py-24 relative bg-gray-50/50 dark:bg-surface-800/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="reveal text-center mb-16">
          <p className="font-mono text-accent text-sm mb-2">04. expertise</p>
          <h2 className="section-title">
            Technical <span className="text-accent">Skills</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mt-3">
            Tools and technologies I work with to build intelligent systems
          </p>
        </div>

        <div className="grid gap-12">
          {/* Skill categories */}
          <div className="space-y-5">
            {skillCategories.map((cat, ci) => (
              <div key={cat.label} className={`reveal delay-${(ci + 1) * 100}`}>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-lg">{cat.icon.length > 2 ? cat.icon : ''}</span>
                  {cat.icon.length <= 3 && (
                    <span className="font-mono text-sm font-bold" style={{ color: cat.color }}>{cat.icon}</span>
                  )}
                  <span className="font-display font-semibold text-gray-900 dark:text-white text-sm">{cat.label}</span>
                  <div className="flex-1 h-px bg-gray-200 dark:bg-white/5" />
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map(s => (
                    <span
                      key={s}
                      className="px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all duration-200 
                                 hover:scale-105 cursor-default border"
                      style={{
                        background: cat.color + '10',
                        color: cat.color,
                        borderColor: cat.color + '30',
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
