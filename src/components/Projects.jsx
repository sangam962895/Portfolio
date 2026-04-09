import { useState } from 'react'

const projects = [
  {
    id: 1,
    title: 'PlantCareAI',
    subtitle: 'AI Plant Disease Detection & Assistant',
    description: 'Full-stack web app using Transfer Learning (TensorFlow/Keras CNN) to detect 40+ plant diseases across 10 crops with 95%+ accuracy. Features an integrated Google Gemini Pro chatbot for personalized agricultural Q&A with session-based diagnosis context.',
    highlights: [
      '95%+ accuracy on 40+ disease classes',
      'Gemini Pro chatbot integration',
      'Image → CNN → Treatment pipeline',
      'Mobile-ready Bootstrap UI',
    ],
    tech: ['Python', 'Flask', 'TensorFlow', 'Keras', 'Transfer Learning', 'Google Gemini Pro', 'CNN'],
    github: 'https://github.com/sangam962895',
    youtube: 'https://youtu.be/sQQ6Sm6ZxMI?si=_6XUQ9P-9UiAygpY',
    ytThumbnail: 'https://img.youtube.com/vi/sQQ6Sm6ZxMI/maxresdefault.jpg',
    color: '#00D4AA',
    icon: '🌿',
    badge: 'Featured',
  },
  {
    id: 2,
    title: 'SummarAIze',
    subtitle: 'Smart Assistant for Research Documents',
    description: 'AI-powered research assistant to analyze long-form PDF/TXT documents. Implements a RAG pipeline using FAISS for semantic search with sub-second retrieval. Supports instant summaries, source-based Q&A, and auto-generated quizzes.',
    highlights: [
      'RAG pipeline with FAISS',
      'Sub-second semantic retrieval',
      'Auto-generated quizzes',
      'FastAPI + Streamlit stack',
    ],
    tech: ['LangChain', 'Streamlit', 'Groq API', 'FastAPI', 'FAISS', 'Python', 'RAG'],
    github: 'https://github.com/sangam962895',
    youtube: 'https://youtu.be/kzRCwWFEZGk?si=T7rGdNt1Vj8nrwvp',
    ytThumbnail: 'https://img.youtube.com/vi/kzRCwWFEZGk/maxresdefault.jpg',
    color: '#0099FF',
    icon: '📄',
    badge: 'RAG',
  },
  {
    id: 3,
    title: 'Talk2Tube',
    subtitle: 'YouTube Q&A Assistant (RAG Based)',
    description: 'Chrome Extension enabling natural language Q&A on YouTube videos using a RAG pipeline. Built with FastAPI backend, LangChain, and ChromaDB for transcript indexing, semantic search, and context-aware response generation with timestamped answers.',
    highlights: [
      'Chrome Extension UI',
      'Real-time transcript chunking',
      'Timestamped video Q&A',
      'Chat history persistence',
    ],
    tech: ['Python', 'LangChain', 'ChromaDB', 'JavaScript', 'FastAPI', 'Chrome Extension APIs', 'RAG'],
    github: 'https://github.com/sangam962895',
    youtube: null,
    ytThumbnail: null,
    color: '#FF6B6B',
    icon: '🎥',
    badge: 'Chrome Extension',
  },
]

function ProjectCard({ project, index }) {
  const [imgError, setImgError] = useState(false)

  return (
    <div
      className={`reveal delay-${(index + 1) * 100} project-card glass-card-light rounded-2xl overflow-hidden 
                  transition-all duration-500 hover:-translate-y-2 group`}
    >
      {/* Thumbnail / Video Preview */}
      {project.ytThumbnail && !imgError ? (
        <div className="relative overflow-hidden h-48 bg-surface-700">
          <img
            src={project.ytThumbnail}
            alt={`${project.title} demo`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={() => setImgError(true)}
          />
          {/* Play overlay */}
          <a
            href={project.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 
                       group-hover:opacity-100 transition-opacity duration-300"
          >
            <div className="w-14 h-14 rounded-full bg-red-600 flex items-center justify-center 
                            shadow-lg shadow-red-600/50 hover:scale-110 transition-transform">
              <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </a>
          {/* Badge */}
          <div className="absolute top-3 left-3">
            <span className="px-2 py-1 rounded-lg text-xs font-mono font-medium"
                  style={{ background: project.color + '20', color: project.color, border: `1px solid ${project.color}40` }}>
              {project.badge}
            </span>
          </div>
        </div>
      ) : (
        <div className="relative h-48 flex items-center justify-center"
             style={{ background: `linear-gradient(135deg, ${project.color}10, ${project.color}05)` }}>
          <span className="text-6xl">{project.icon}</span>
          <div className="absolute top-3 left-3">
            <span className="px-2 py-1 rounded-lg text-xs font-mono font-medium"
                  style={{ background: project.color + '20', color: project.color, border: `1px solid ${project.color}40` }}>
              {project.badge}
            </span>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white">{project.title}</h3>
            <p className="text-sm font-mono mt-0.5" style={{ color: project.color }}>{project.subtitle}</p>
          </div>
        </div>

        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4">{project.description}</p>

        {/* Highlights */}
        <ul className="space-y-1.5 mb-5">
          {project.highlights.map(h => (
            <li key={h} className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
              <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: project.color }} />
              {h}
            </li>
          ))}
        </ul>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech.map(t => (
            <span key={t} className="px-2 py-1 rounded-md text-xs font-mono bg-gray-100 dark:bg-surface-700 
                                     text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-white/5">
              {t}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl 
                       border border-gray-300 dark:border-white/10 text-sm font-semibold font-display
                       text-gray-700 dark:text-gray-300 hover:border-accent hover:text-accent
                       transition-all duration-200 hover:-translate-y-0.5"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
            </svg>
            GitHub
          </a>
          {project.youtube ? (
            <a
              href={project.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl 
                         bg-red-600/10 border border-red-500/30 text-red-500 text-sm font-semibold font-display
                         hover:bg-red-600/20 transition-all duration-200 hover:-translate-y-0.5"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
              Watch Demo
            </a>
          ) : (
            <span className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl 
                             border border-gray-200 dark:border-white/5 text-gray-400 text-sm font-semibold font-display
                             cursor-not-allowed opacity-50">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.069A1 1 0 0121 8.82v6.36a1 1 0 01-1.447.894L15 14M3 8a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" />
              </svg>
              Demo Soon
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative bg-gray-50/50 dark:bg-surface-800/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="reveal text-center mb-16">
          <p className="font-mono text-accent text-sm mb-2">02. my work</p>
          <h2 className="section-title">
            Featured <span className="text-accent">Projects</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mt-3 max-w-xl mx-auto">
            End-to-end AI systems built with production-grade architecture — from data pipelines to deployed interfaces.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* View all on GitHub */}
        <div className="text-center mt-10 reveal">
          <a
            href="https://github.com/sangam962895"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost inline-flex"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
            </svg>
            View All on GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
