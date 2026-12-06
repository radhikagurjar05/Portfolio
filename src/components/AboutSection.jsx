import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { ABOUT_CONTENT } from '../data/portfolioData'

export default function AboutSection() {
  return (
    <section id="about" className="relative py-24 md:py-32 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="reveal">
          <div className="section-label mb-5">ABOUT ME</div>
          <h2 className="font-display font-black uppercase text-4xl md:text-5xl lg:text-6xl leading-[1.08] tracking-tight">
            PASSIONATE ABOUT BUILDING{' '}
            <span className="text-gradient-primary">PYTHON FULL-STACK</span>{' '}
            APPLICATIONS
          </h2>
        </div>

        <div className="reveal mt-8 space-y-5 text-[var(--text-muted)] text-base sm:text-lg leading-relaxed max-w-3xl mx-auto">
          {ABOUT_CONTENT.paragraphs.map((text, idx) => (
            <p key={idx}>{text}</p>
          ))}
        </div>

        <div className="reveal mt-12 grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-2xl mx-auto">
          {ABOUT_CONTENT.stats.map((stat) => (
            <div
              key={stat.label}
              className="glass border-glow rounded-2xl p-6 text-center"
            >
              <div className="font-display font-black text-3xl text-[var(--accent)]">
                {stat.value}
              </div>
              <div className="mt-1.5 text-xs sm:text-sm text-[var(--text-muted)]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div className="reveal mt-10">
          <a
            href="#contact"
            className="group btn-primary inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-display font-bold text-sm sm:text-base"
          >
            <span>Get In Touch</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </div>

        <div className="reveal mt-14 glass border-glow rounded-3xl p-8 md:p-10 text-left">
          <h3 className="font-display text-2xl font-bold text-gradient-secondary mb-6">
            What Makes Me Different
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {ABOUT_CONTENT.differentiators.map((point, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-4 rounded-2xl bg-[var(--chip-bg)]/60 border border-[var(--border-subtle)]"
              >
                <CheckCircle2 className="w-5 h-5 text-[var(--accent)] shrink-0 mt-0.5" />
                <span className="text-sm text-[var(--text-soft)] leading-relaxed">
                  {point}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
