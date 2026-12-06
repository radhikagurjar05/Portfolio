import { Cpu, Layout, Server, Wrench } from 'lucide-react'
import { FOCUS_INTERESTS, SKILL_CATEGORIES } from '../data/portfolioData'

const ICON_MAP = {
  Server,
  Layout,
  Wrench,
  Cpu,
}

export default function SkillsSection() {
  return (
    <section id="skills" className="relative py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="reveal text-center mb-14">
          <div className="section-label mb-5">SKILLS &amp; EXPERTISE</div>
          <h2 className="font-display font-black uppercase text-4xl md:text-5xl tracking-tight">
            <span className="text-gradient-primary">PYTHON FULL-STACK</span> SKILLS I BRING
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = ICON_MAP[category.icon] || Server
            return (
              <div
                key={category.id}
                className="reveal group glass border-glow rounded-3xl p-7 md:p-8"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-11 h-11 rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center transition-colors duration-300 group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-fg)]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[var(--text)]">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm bg-[var(--chip-bg)] text-[var(--text-soft)] border border-[var(--border-subtle)] hover:border-[var(--accent-border)] hover:text-[var(--text)] transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        <div className="reveal mt-12 text-center">
          <p className="text-sm font-medium text-[var(--text-muted)] uppercase tracking-[0.2em] mb-5">
            Core Focus Areas
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {FOCUS_INTERESTS.map((interest) => (
              <span
                key={interest}
                className="px-4 py-2 rounded-full text-xs sm:text-sm font-medium border"
                style={{
                  backgroundColor: 'var(--sec-soft)',
                  borderColor: 'var(--sec-border)',
                  color: 'var(--sec-text)',
                }}
              >
                {interest}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
