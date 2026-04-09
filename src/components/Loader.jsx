import { useEffect, useState } from 'react'

export default function Loader() {
  const [progress, setProgress] = useState(0)
  const [text, setText] = useState('Initializing...')

  const stages = ['Loading assets...', 'Building interface...', 'Almost ready...']

  useEffect(() => {
    let p = 0
    const interval = setInterval(() => {
      p += Math.random() * 15 + 5
      if (p >= 100) p = 100
      setProgress(Math.min(p, 100))
      if (p < 40) setText(stages[0])
      else if (p < 80) setText(stages[1])
      else setText(stages[2])
      if (p >= 100) clearInterval(interval)
    }, 150)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 bg-surface-900 flex flex-col items-center justify-center z-50">
      <div className="orb-1 orb absolute" />
      <div className="orb-2 orb absolute" />
      
      <div className="relative z-10 flex flex-col items-center gap-8">
        {/* Logo */}
        <div className="w-20 h-20 rounded-2xl border border-accent/30 flex items-center justify-center 
                        bg-surface-800 shadow-lg shadow-accent/20 animate-float">
          <span className="font-display text-4xl font-bold text-accent">S</span>
        </div>

        {/* Name */}
        <div className="text-center">
          <h1 className="font-display text-2xl font-bold text-white">Sangam Kumar Gupta</h1>
          <p className="text-accent text-sm font-mono mt-1">AI/ML Engineer</p>
        </div>

        {/* Progress bar */}
        <div className="w-64">
          <div className="flex justify-between text-xs text-gray-500 mb-2 font-mono">
            <span>{text}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-1 bg-surface-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-accent to-cyan-400 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
