import { useEffect, useState } from 'react'
import { ArrowRight, Github, Linkedin, Mail, Phone } from 'lucide-react'
import { MARQUEE_ITEMS, PERSONAL_INFO } from '../data/portfolioData'

export default function HeroSection() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY || 0)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between pt-24 overflow-hidden bg-[var(--bg)]"
    >
      {/* Subtle architectural grid + ambient theme glow orbs */}
      <div className="absolute inset-0 hero-grid-bg opacity-65 pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, transparent, var(--bg) 92%)',
        }}
      />
      <div
        style={{
          transform: `translate3d(0, ${scrollY * 0.12}px, 0)`,
          backgroundColor: 'var(--orb-1)',
        }}
        className="absolute -top-24 right-[8%] w-[460px] h-[460px] rounded-full blur-[125px] pointer-events-none"
      />
      <div
        style={{
          transform: `translate3d(0, ${-scrollY * 0.08}px, 0)`,
          backgroundColor: 'var(--orb-2)',
        }}
        className="absolute bottom-16 -left-24 w-[430px] h-[430px] rounded-full blur-[125px] pointer-events-none"
      />

      {/* Main 2-column hero */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 py-8 md:py-12 grid lg:grid-cols-12 gap-10 items-center my-auto">
        {/* Left column */}
        <div className="lg:col-span-7 space-y-7">
          <div className="section-label">
            <span>{PERSONAL_INFO.fullName.toUpperCase()} · FULL STACK PYTHON</span>
          </div>

          <h1 className="font-display font-black uppercase text-4xl sm:text-6xl md:text-[4.15rem] leading-[1.03] tracking-tight text-[var(--text)]">
            HEY! I&apos;M <span className="text-gradient-blue-name">{PERSONAL_INFO.firstName}</span>
            <br />
            FULL STACK <span className="text-gradient-secondary">PYTHON</span>
            <br />
            DEVELOPER
          </h1>

          <p className="text-[var(--text-muted)] text-base sm:text-lg max-w-xl leading-relaxed">
            {PERSONAL_INFO.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#contact"
              className="group btn-primary inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-display font-bold text-sm sm:text-base"
            >
              <span>Get In Touch</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <div className="flex items-center gap-3">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="w-11 h-11 rounded-full glass border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-soft)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] transition-all"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-11 h-11 rounded-full glass border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-soft)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] transition-all"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                aria-label="Email"
                className="w-11 h-11 rounded-full glass border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-soft)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] transition-all"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.phoneHref}
                aria-label="Phone"
                className="w-11 h-11 rounded-full glass border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-soft)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] transition-all"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Right column: Glowing Circular Portrait */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-72 h-72 sm:w-88 sm:h-88 md:w-[370px] md:h-[370px] flex items-center justify-center">
            <div
              className="absolute inset-0 rounded-full blur-2xl opacity-65"
              style={{ background: 'var(--ring-grad)' }}
            />

            <div
              className="relative w-full h-full rounded-full p-1.5 glow-primary"
              style={{ background: 'var(--ring-grad)' }}
            >
              <div
                className="w-full h-full rounded-full overflow-hidden relative"
                style={{ background: 'var(--emblem-bg)' }}
              >
                <img
                  src="/radhika-portrait.jpg"
                  alt={PERSONAL_INFO.fullName}
                  className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>

            {/* Top-right floating glass badge */}
            <div className="absolute -top-2 -right-2 sm:right-0 glass border-glow rounded-2xl px-4 py-3 shadow-xl">
              <div className="font-display font-bold text-lg text-[var(--sec-text)]">
                {PERSONAL_INFO.dsaCount}
              </div>
              <div className="text-xs text-[var(--text-muted)]">DSA Problems</div>
            </div>

            {/* Bottom-left floating glass badge */}
            <div className="absolute -bottom-2 -left-2 sm:left-0 glass border-glow rounded-2xl px-5 py-3 shadow-xl">
              <div className="font-display font-bold text-lg text-[var(--accent)]">
                {PERSONAL_INFO.cgpa} CGPA
              </div>
              <div className="text-xs text-[var(--text-muted)]">{PERSONAL_INFO.university}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Infinite Marquee Ticker */}
      <div
        className="relative z-10 border-y border-[var(--border-subtle)] backdrop-blur-md py-4 overflow-hidden"
        style={{ backgroundColor: 'var(--ticker-bg)' }}
      >
        <div className="animate-marquee flex items-center">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div key={idx} className="flex items-center shrink-0">
              <span className="w-2 h-2 rounded-full bg-[var(--accent)] mx-6 glow-primary" />
              <span className="text-sm font-medium text-[var(--text-soft)] tracking-wide whitespace-nowrap">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
