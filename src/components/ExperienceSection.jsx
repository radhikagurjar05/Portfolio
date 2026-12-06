import { Briefcase } from 'lucide-react'
import { EXPERIENCES } from '../data/portfolioData'

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative py-24 md:py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="reveal text-center mb-16">
          <div className="section-label mb-5">EXPERIENCE</div>
          <h2 className="font-display font-black uppercase text-4xl md:text-5xl tracking-tight">
            MY <span className="text-gradient-primary">JOURNEY</span> SO FAR
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-[var(--border-subtle)] md:-translate-x-1/2" />

          <div className="space-y-12">
            {EXPERIENCES.map((item, idx) => {
              const isLeft = idx % 2 === 0
              return (
                <div
                  key={item.role}
                  className={`reveal relative flex flex-col md:flex-row items-start ${
                    isLeft ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  <div
                    className={`absolute left-4 md:left-1/2 -translate-x-1/2 top-6 w-3.5 h-3.5 rounded-full z-10 ${
                      item.current
                        ? 'bg-[var(--accent)] glow-primary ring-4 ring-[var(--accent-soft)]'
                        : 'bg-[var(--chip-bg)] border-2 border-[var(--accent)]'
                    }`}
                  />

                  <div
                    className={`ml-12 md:ml-0 md:w-[calc(50%-2.25rem)] glass border-glow rounded-3xl p-7 ${
                      isLeft ? 'md:text-right' : 'md:text-left'
                    }`}
                  >
                    <div
                      className={`inline-flex items-center gap-2 text-xs font-semibold text-[var(--accent)] mb-2 ${
                        isLeft ? 'md:flex-row-reverse' : ''
                      }`}
                    >
                      <Briefcase className="w-3.5 h-3.5" />
                      <span>{item.period}</span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-[var(--text)]">
                      {item.role}
                    </h3>
                    <p className="text-sm font-medium text-[var(--sec-text)] mt-1 mb-4">
                      {item.company}
                    </p>

                    <ul className="space-y-2 text-sm text-[var(--text-muted)] leading-relaxed">
                      {item.bullets.map((bullet, bIdx) => (
                        <li key={bIdx}>• {bullet}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
