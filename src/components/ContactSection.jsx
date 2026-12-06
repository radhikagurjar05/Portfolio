import { ArrowUpRight, Github, Heart, Linkedin, Mail, MapPin, Phone } from 'lucide-react'
import { EDUCATION, PERSONAL_INFO } from '../data/portfolioData'

const CONTACT_CARDS = [
  {
    label: 'PHONE',
    value: PERSONAL_INFO.phone,
    href: PERSONAL_INFO.phoneHref,
    icon: Phone,
    external: false,
  },
  {
    label: 'EMAIL',
    value: PERSONAL_INFO.email,
    href: `mailto:${PERSONAL_INFO.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: 'LINKEDIN',
    value: PERSONAL_INFO.linkedinLabel,
    href: PERSONAL_INFO.linkedin,
    icon: Linkedin,
    external: true,
  },
  {
    label: 'GITHUB',
    value: PERSONAL_INFO.githubLabel,
    href: PERSONAL_INFO.github,
    icon: Github,
    external: true,
  },
]

export default function ContactSection() {
  return (
    <section id="contact" className="relative pt-24 md:pt-32 pb-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="reveal text-center mb-14">
          <div className="section-label mb-5">CONTACT</div>
          <h2 className="font-display font-black uppercase text-4xl md:text-5xl tracking-tight">
            LET&apos;S <span className="text-gradient-primary">CONNECT</span>
          </h2>
          <p className="text-[var(--text-muted)] text-sm sm:text-base mt-4 max-w-xl mx-auto leading-relaxed">
            I&apos;m always open to discussing software engineering opportunities, AI &amp; full-stack Python projects, or collaborations.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CONTACT_CARDS.map((card) => {
            const Icon = card.icon
            return (
              <a
                key={card.label}
                href={card.href}
                target={card.external ? '_blank' : undefined}
                rel={card.external ? 'noreferrer' : undefined}
                className="reveal group glass border-glow rounded-2xl p-6 text-center flex flex-col items-center justify-between hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center mb-4 transition-colors duration-300 group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-fg)]">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-[11px] font-semibold tracking-[0.18em] text-[var(--text-muted)] uppercase">
                  {card.label}
                </div>
                <div className="mt-1.5 text-sm font-bold text-[var(--text)] break-all">
                  {card.value}
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent)] mt-3 transition-colors" />
              </a>
            )
          })}
        </div>

        <div className="reveal glass rounded-3xl p-8 md:p-10 border-glow max-w-3xl mx-auto mt-16">
          <h3 className="font-display text-2xl md:text-3xl font-bold text-gradient-secondary text-center mb-8">
            Education
          </h3>

          <div className="divide-y divide-[var(--border-subtle)]">
            {EDUCATION.map((edu) => (
              <div
                key={edu.degree}
                className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div>
                  <div className="font-display font-bold text-base text-[var(--text)]">
                    {edu.degree}
                  </div>
                  <div className="text-sm text-[var(--text-muted)] mt-0.5">
                    {edu.institution} · {edu.period}
                  </div>
                </div>
                <div className="font-display font-bold text-sm sm:text-base text-[var(--accent)] shrink-0">
                  {edu.score}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[var(--text-muted)]">
          <p className="flex items-center gap-1.5">
            <span>© 2026 {PERSONAL_INFO.fullName}. Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-[var(--sec-text)] fill-current" />
            <span>and code.</span>
          </p>
          <p className="inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span>{PERSONAL_INFO.location}</span>
          </p>
        </div>
      </div>
    </section>
  )
}
