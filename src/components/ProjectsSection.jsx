import { useState } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight, ExternalLink, Github, Sparkles, Star } from 'lucide-react'
import { PERSONAL_INFO, PROJECTS } from '../data/portfolioData'

function ProjectPreview({ project, primaryHref }) {
  const gallery = project.images && project.images.length > 0 ? project.images : [project.image]
  const [activeIndex, setActiveIndex] = useState(0)
  const hasMultiple = gallery.length > 1

  const handlePrev = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setActiveIndex((prev) => (prev - 1 + gallery.length) % gallery.length)
  }

  const handleNext = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setActiveIndex((prev) => (prev + 1) % gallery.length)
  }

  return (
    <div
      className="relative w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--surface-solid)] aspect-[16/9] max-h-[460px]"
    >
      <a href={primaryHref} target="_blank" rel="noreferrer" className="block w-full h-full">
        <img
          src={gallery[activeIndex]}
          alt={`${project.title} preview ${activeIndex + 1}`}
          className={`w-full h-full object-cover ${
            project.imagePosition || 'object-center'
          } transition-transform duration-500 group-hover:scale-105`}
        />
      </a>

      <div
        className="absolute inset-x-0 bottom-0 h-20 pointer-events-none"
        style={{
          background: 'linear-gradient(to top, rgba(9, 11, 20, 0.55), transparent)',
        }}
      />

      {hasMultiple && (
        <>
          <button
            type="button"
            onClick={handlePrev}
            aria-label={`Previous ${project.title} screenshot`}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/55 hover:bg-black/80 text-white border border-white/15 flex items-center justify-center backdrop-blur-sm transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label={`Next ${project.title} screenshot`}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/55 hover:bg-black/80 text-white border border-white/15 flex items-center justify-center backdrop-blur-sm transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-sm border border-white/15">
            {gallery.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Show ${project.title} screenshot ${idx + 1}`}
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  setActiveIndex(idx)
                }}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex ? 'w-5 bg-[var(--accent)]' : 'w-1.5 bg-white/50 hover:bg-white/80'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="reveal text-center mb-14">
          <div className="section-label mb-5">CASE STUDIES &amp; PROJECTS</div>
          <h2 className="font-display font-black uppercase text-4xl md:text-5xl tracking-tight">
            RECENT <span className="text-gradient-primary">PROJECTS</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {PROJECTS.map((project) => {
            const primaryHref = project.liveUrl || project.ctaUrl
            return (
              <article
                key={project.id}
                className={`reveal group glass rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-300 border-glow ${
                  project.featured ? 'ring-1 ring-[var(--accent-border)]' : ''
                }`}
              >
                <div>
                  <ProjectPreview project={project} primaryHref={primaryHref} />

                  <div className="p-7 md:p-9">
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <span className="section-label">
                        {project.featured && <Star className="w-3 h-3 fill-current" />}
                        <span>{project.badge}</span>
                      </span>
                      <a
                        href={primaryHref}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${project.title}`}
                        className="text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors"
                      >
                        <ArrowUpRight className="w-5 h-5" />
                      </a>
                    </div>

                    <h3 className="font-display text-2xl md:text-3xl font-bold text-[var(--text)]">
                      {project.title}
                    </h3>
                    <p className="text-sm font-medium text-[var(--sec-text)] mt-1 mb-6">
                      {project.subtitle}
                    </p>

                    <div className="space-y-4 text-sm leading-relaxed">
                      <div>
                        <div className="text-xs font-bold tracking-wider uppercase text-[var(--accent)] mb-1">
                          PROBLEM
                        </div>
                        <p className="text-[var(--text-soft)]">{project.problem}</p>
                      </div>
                      <div>
                        <div className="text-xs font-bold tracking-wider uppercase text-[var(--sec-text)] mb-1">
                          SOLUTION
                        </div>
                        <p className="text-[var(--text-soft)]">{project.solution}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mt-6">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full text-xs bg-[var(--chip-bg)] text-[var(--text-soft)] border border-[var(--border-subtle)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-7 md:px-9 pb-7 md:pb-9 flex flex-wrap items-center gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>{project.liveLabel || 'View Live'}</span>
                    </a>
                  )}
                  <a
                    href={project.ctaUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={
                      project.liveUrl
                        ? 'inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold glass border border-[var(--accent-border)] text-[var(--accent)] hover:bg-[var(--accent-soft)] transition-all'
                        : 'btn-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold'
                    }
                  >
                    <Github className="w-4 h-4" />
                    <span>{project.ctaLabel}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </article>
            )
          })}
        </div>

        <div className="reveal mt-8 glass border-glow rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--sec-text)] mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Open Source &amp; Coding Portfolio</span>
            </div>
            <h3 className="font-display text-2xl font-bold text-[var(--text)]">
              Explore More Repositories &amp; Solutions
            </h3>
            <p className="text-sm text-[var(--text-muted)] mt-2 max-w-2xl leading-relaxed">
              Full-stack Python web apps, Flask REST APIs, Java &amp; Python implementations, and continuous DSA practice across 350+ solved problems.
            </p>
          </div>
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noreferrer"
            className="btn-primary shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full font-display font-bold text-sm"
          >
            <span>View GitHub</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
