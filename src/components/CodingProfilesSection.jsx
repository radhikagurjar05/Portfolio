import { ArrowUpRight } from 'lucide-react'
import { CODING_PROFILES } from '../data/portfolioData'

function LeetCodeSymbol({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M13.483 2.642a1.25 1.25 0 0 1 1.768 0l.53.53a1.25 1.25 0 0 1 0 1.768L10.72 10h6.03a1.25 1.25 0 1 1 0 2.5H9.14l-2.62 2.62a3.25 3.25 0 0 0 0 4.596l1.764 1.764a3.25 3.25 0 0 0 4.596 0l3.82-3.82a1.25 1.25 0 1 1 1.768 1.768l-3.82 3.82a5.75 5.75 0 0 1-8.132 0L4.752 21.484a5.75 5.75 0 0 1 0-8.132l8.73-10.71Z"
        fill="#FFA116"
      />
      <path
        d="M11.75 13.75h7a1.25 1.25 0 1 1 0 2.5h-7a1.25 1.25 0 1 1 0-2.5Z"
        fill="currentColor"
      />
    </svg>
  )
}

function HackerRankSymbol({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 1.75 21 6.95v10.1l-9 5.2-9-5.2V6.95l9-5.2Z"
        fill="#00EA64"
        fillOpacity="0.18"
        stroke="#00EA64"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M7.8 7.5v9M13.2 7.5v9M7.8 12h5.4"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <rect x="14.7" y="13.8" width="3.2" height="2.7" rx="0.5" fill="#00EA64" />
    </svg>
  )
}

function GfgSymbol({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M10.5 11.5H5.25a3.75 3.75 0 1 0 3.53 5M13.5 11.5h5.25a3.75 3.75 0 1 1-3.53 5"
        stroke="#22C55E"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.5 12.5a3.75 3.75 0 1 0-3.75 3.75h1.5M13.5 12.5a3.75 3.75 0 1 1 3.75 3.75h-1.5"
        stroke="#22C55E"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="7.2" cy="10.2" r="2.6" stroke="#22C55E" strokeWidth="2.1" />
      <circle cx="16.8" cy="10.2" r="2.6" stroke="#22C55E" strokeWidth="2.1" />
      <path d="M9.8 10.2h4.4" stroke="#22C55E" strokeWidth="2.1" strokeLinecap="round" />
    </svg>
  )
}

const PLATFORM_SYMBOLS = {
  leetcode: LeetCodeSymbol,
  hackerrank: HackerRankSymbol,
  gfg: GfgSymbol,
}

export default function CodingProfilesSection() {
  return (
    <section id="coding-profiles" className="relative py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="reveal text-center mb-14">
          <div className="section-label mb-5">COMPETITIVE PROGRAMMING</div>
          <h2 className="font-display font-black uppercase text-4xl md:text-5xl tracking-tight">
            MY <span className="text-gradient-blue-name">CODING</span>{' '}
            <span className="text-gradient-secondary">PROFILES</span>
          </h2>
          <p className="text-[var(--text-muted)] text-sm sm:text-base mt-4 max-w-2xl mx-auto">
            Consistent problem solving and algorithmic practice across LeetCode, HackerRank, and GeeksforGeeks.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {CODING_PROFILES.map((profile) => {
            const Symbol = PLATFORM_SYMBOLS[profile.id] || LeetCodeSymbol
            return (
              <div
                key={profile.id}
                className="reveal group glass border-glow rounded-3xl p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center border text-[var(--text)]"
                      style={{
                        backgroundColor: `${profile.accentColor}1a`,
                        borderColor: `${profile.accentColor}45`,
                      }}
                    >
                      <Symbol className="w-7 h-7" />
                    </div>
                    <span
                      className="px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase border"
                      style={{
                        backgroundColor: `${profile.accentColor}16`,
                        borderColor: `${profile.accentColor}40`,
                        color: profile.accentColor,
                      }}
                    >
                      {profile.badge}
                    </span>
                  </div>

                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                    {profile.platform}
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[var(--text)] mt-1">
                    {profile.headline}
                  </h3>
                  <p className="text-sm font-medium text-[var(--sec-text)] mt-1 mb-5">
                    {profile.subtitle}
                  </p>

                  <ul className="space-y-2.5 text-sm text-[var(--text-muted)] leading-relaxed mb-6">
                    {profile.highlights.map((item, idx) => (
                      <li key={idx}>• {item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {profile.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-xs bg-[var(--chip-bg)] text-[var(--text-soft)] border border-[var(--border-subtle)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={profile.url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold"
                  >
                    <span>{profile.ctaLabel}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
