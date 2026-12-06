import { useState } from 'react'
import { Menu, Palette, X } from 'lucide-react'
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData'

const THEMES = [
  { id: 'indigo-sky', label: 'Midnight', swatch: '#38bdf8', ring: '#6366f1' },
  { id: 'charcoal-earth', label: 'Charcoal', swatch: '#e0ac69', ring: '#c96f4b' },
  { id: 'light-emerald', label: 'Light', swatch: '#059669', ring: '#4f46e5' },
]

export default function Navbar({ activeSection, theme, onThemeChange }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-strong">
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-4">
        <a
          href="#home"
          className="font-display text-2xl font-bold tracking-tight flex items-center shrink-0"
        >
          <span className="text-gradient-primary">{PERSONAL_INFO.brandFirstLetter}</span>
          <span className="text-[var(--text)]">{PERSONAL_INFO.brandRest}</span>
        </a>

        <div className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-[var(--accent)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                {link.label}
              </a>
            )
          })}
        </div>

        <div className="flex items-center gap-3">
          {/* Theme Switcher Pill */}
          <div
            className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-full glass border border-[var(--border-subtle)]"
            role="group"
            aria-label="Color theme switcher"
          >
            <Palette className="w-3.5 h-3.5 text-[var(--text-muted)] ml-1 mr-0.5" />
            {THEMES.map((t) => {
              const selected = theme === t.id
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onThemeChange(t.id)}
                  title={`Switch to ${t.label} theme`}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    selected
                      ? 'bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text)] border border-transparent'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{
                      background: `linear-gradient(135deg, ${t.swatch}, ${t.ring})`,
                    }}
                  />
                  <span>{t.label}</span>
                </button>
              )
            })}
          </div>

          <a
            href="#contact"
            className="btn-primary px-5 py-2.5 rounded-full text-sm font-semibold font-display shrink-0"
          >
            Let&apos;s Talk
          </a>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden w-10 h-10 rounded-full glass flex items-center justify-center text-[var(--text)] border border-[var(--border-subtle)]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="lg:hidden glass-strong border-t border-[var(--border-subtle)] px-6 py-4 flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2 pb-2 border-b border-[var(--border-subtle)]">
            {THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => onThemeChange(t.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${
                  theme === t.id
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)]'
                    : 'text-[var(--text-muted)] border border-[var(--border-subtle)]'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ background: `linear-gradient(135deg, ${t.swatch}, ${t.ring})` }}
                />
                <span>{t.label}</span>
              </button>
            ))}
          </div>

          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setMobileOpen(false)}
              className={`py-2 text-sm font-medium ${
                activeSection === link.id
                  ? 'text-[var(--accent)]'
                  : 'text-[var(--text-soft)] hover:text-[var(--text)]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}
