export default function GitHubStats() {
  const username = 'sangam962895'

  return (
    <section id="github" className="py-24 relative bg-gray-50/50 dark:bg-surface-800/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="reveal text-center mb-16">
          <p className="font-mono text-accent text-sm mb-2">06. open source</p>
          <h2 className="section-title">
            GitHub <span className="text-accent">Activity</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mt-3">
            Building in public — check out my code and contributions
          </p>
        </div>

        <div className="space-y-6 reveal delay-100">
          {/* Stats cards row */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Public Repos', value: '10+', icon: '📁' },
              { label: 'Languages', value: 'Python, JS', icon: '💻' },
              { label: 'AI Projects', value: '3', icon: '🤖' },
              { label: 'Contributions', value: 'Active', icon: '📈' },
            ].map((stat) => (
              <div key={stat.label} className="glass-card-light p-5 rounded-2xl text-center 
                                               hover:-translate-y-1 transition-transform duration-300">
                <div className="text-2xl mb-2">{stat.icon}</div>
                <div className="font-display font-bold text-xl text-gray-900 dark:text-white">{stat.value}</div>
                <div className="text-xs text-gray-500 dark:text-gray-500 font-mono mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* GitHub readme stats images */}
          <div className="grid md:grid-cols-2 gap-4">
            {/* Stats card */}
            <div className="glass-card-light p-4 rounded-2xl overflow-hidden">
              <img
                src={`https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&theme=transparent&title_color=00D4AA&text_color=9CA3AF&icon_color=00D4AA&border_color=ffffff10&hide_border=false&count_private=true`}
                alt="GitHub Stats"
                className="w-full rounded-xl"
                loading="lazy"
              />
            </div>

            {/* Top languages */}
            <div className="glass-card-light p-4 rounded-2xl overflow-hidden">
              <img
                src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${username}&layout=compact&theme=transparent&title_color=00D4AA&text_color=9CA3AF&icon_color=00D4AA&border_color=ffffff10&langs_count=6`}
                alt="Top Languages"
                className="w-full rounded-xl"
                loading="lazy"
              />
            </div>
          </div>

          {/* Streak stats */}
          <div className="glass-card-light p-4 rounded-2xl overflow-hidden flex justify-center">
            <img
              src={`https://streak-stats.demolab.com/?user=${username}&theme=transparent&background=00000000&border=ffffff10&stroke=00D4AA&ring=00D4AA&fire=FF6B6B&currStreakLabel=00D4AA&sideLabels=9CA3AF&dates=6B7280&hide_border=false`}
              alt="GitHub Streak"
              className="rounded-xl max-w-xl w-full"
              loading="lazy"
            />
          </div>

          {/* Contribution graph */}
          <div className="glass-card-light p-4 rounded-2xl overflow-hidden">
            <img
              src={`https://github-readme-activity-graph.vercel.app/graph?username=${username}&theme=react-dark&bg_color=00000000&color=00D4AA&line=00D4AA&point=00FFD0&area=true&hide_border=true`}
              alt="Contribution Graph"
              className="w-full rounded-xl"
              loading="lazy"
            />
          </div>

          {/* CTA */}
          <div className="text-center pt-4">
            <a
              href={`https://github.com/${username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
              </svg>
              Visit GitHub Profile
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
