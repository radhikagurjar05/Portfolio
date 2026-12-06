import { Award, Code2, Cloud, Database, Terminal, Trophy } from 'lucide-react'
import { ACHIEVEMENTS } from '../data/portfolioData'

const BADGE_ICONS = [Database, Cloud, Code2, Trophy, Terminal]

export default function AchievementsSection() {
  return (
    <section id="achievements" className="relative py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="reveal text-center mb-14">
          <div className="section-label mb-5">CREDENTIALS &amp; MILESTONES</div>
          <h2 className="font-display font-black uppercase text-4xl md:text-5xl tracking-tight">
            CERTIFICATES &amp;{' '}
            <span className="text-gradient-secondary">ACHIEVEMENTS</span>
          </h2>
          <p className="text-[var(--text-muted)] text-sm sm:text-base mt-4 max-w-2xl mx-auto">
            Verified technical certifications from NPTEL &amp; Infosys Springboard alongside competitive programming milestones.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = BADGE_ICONS[idx % BADGE_ICONS.length]
            const isPrimary = item.accent === 'primary'
            return (
              <div
                key={item.title}
                className="reveal group glass border-glow rounded-3xl p-6 flex flex-col min-h-[300px] relative overflow-hidden"
              >
                <div className="flex items-center justify-between gap-2 min-h-[28px]">
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase border"
                    style={
                      isPrimary
                        ? {
                            backgroundColor: 'var(--accent-soft)',
                            color: 'var(--accent)',
                            borderColor: 'var(--accent-border)',
                          }
                        : {
                            backgroundColor: 'var(--sec-soft)',
                            color: 'var(--sec-text)',
                            borderColor: 'var(--sec-border)',
                          }
                    }
                  >
                    <Award className="w-3 h-3" />
                    <span>{item.badge}</span>
                  </span>
                </div>

                <div className="my-7 flex justify-center">
                  <div
                    className={`w-16 h-16 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${
                      isPrimary ? 'glow-primary' : 'glow-secondary'
                    }`}
                    style={
                      isPrimary
                        ? { background: 'var(--btn-bg)', color: '#ffffff' }
                        : {
                            background: 'linear-gradient(135deg, var(--sec-grad-1), var(--sec-grad-2))',
                            color: '#ffffff',
                          }
                    }
                  >
                    <Icon className="w-7 h-7" />
                  </div>
                </div>

                <div className="flex-1">
                  <h3 className="font-display text-lg font-bold text-[var(--text)] leading-snug">
                    {item.title}
                  </h3>
                  <p
                    className="text-xs font-semibold mt-1"
                    style={{ color: isPrimary ? 'var(--accent)' : 'var(--sec-text)' }}
                  >
                    {item.issuer}
                  </p>
                  <p className="text-xs text-[var(--text-muted)] mt-2.5 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
