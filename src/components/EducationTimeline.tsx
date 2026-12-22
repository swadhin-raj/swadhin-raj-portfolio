import { motion } from 'framer-motion';
import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { educationData } from '../data/education';
import { SectionHeader } from './SectionHeader';

export function EducationTimeline() {
  return (
    <section
      id="education"
      className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          eyebrow="ACADEMIC FOUNDATION"
          title="Education & Academic Milestones."
          subtitle="Undergraduate specialization in Computer Science & Engineering (AI & ML) built on strong foundational academics."
        />

        <div className="relative mx-auto max-w-4xl">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'top' }}
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-4 w-px bg-gradient-to-b from-[var(--accent-primary)] via-[var(--accent-secondary)] to-[var(--border-subtle)] sm:left-6"
          />

          <div className="space-y-6">
            {educationData.map((edu, index) => (
              <motion.article
                key={edu.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="relative pl-12 sm:pl-16"
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-6 left-[9px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 bg-[var(--bg-primary)] sm:left-[17px] ${
                    edu.isCurrent
                      ? 'border-[var(--accent-primary)]'
                      : 'border-[var(--accent-secondary)]'
                  }`}
                >
                  {edu.isCurrent && (
                    <motion.span
                      animate={{ scale: [1, 1.8, 1], opacity: [0.9, 0, 0.9] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute inset-0 rounded-full bg-[var(--accent-primary)]"
                    />
                  )}
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      edu.isCurrent ? 'bg-[var(--accent-primary)]' : 'bg-[var(--accent-secondary)]'
                    }`}
                  />
                </span>

                <div className="surface-panel surface-panel-interactive rounded-3xl p-6 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <span className="font-mono-tech text-[11px] font-semibold tracking-wider text-[var(--accent-primary)] uppercase">
                          {edu.level}
                        </span>
                        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-0.5 font-mono-tech text-[11px] text-[var(--text-secondary)]">
                          {edu.statusTag}
                        </span>
                      </div>

                      <h3 className="font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                        {edu.title}
                      </h3>

                      {(edu.institution || edu.location) && (
                        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[var(--text-secondary)]">
                          {edu.institution && (
                            <span className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)]">
                              <GraduationCap
                                className="h-4 w-4 text-[var(--accent-primary)]"
                                aria-hidden="true"
                              />
                              {edu.institution}
                            </span>
                          )}
                          {edu.location && (
                            <span className="inline-flex items-center gap-1.5">
                              <MapPin
                                className="h-3.5 w-3.5 text-[var(--accent-secondary)]"
                                aria-hidden="true"
                              />
                              {edu.location}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 sm:flex-col sm:items-end">
                      <span className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 font-mono-tech text-xs text-[var(--text-secondary)]">
                        <Calendar className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                        {edu.period}
                      </span>

                      <div className="rounded-xl border border-[var(--border-accent)] bg-[var(--badge-bg)] px-3.5 py-1.5 text-right">
                        <span className="font-mono-tech text-[10px] tracking-wider text-[var(--text-secondary)] uppercase">
                          {edu.metricLabel}:{' '}
                        </span>
                        <span className="font-mono-tech text-sm font-bold text-[var(--accent-primary)]">
                          {edu.metricValue}
                        </span>
                      </div>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-1.5 border-t border-[var(--border-subtle)] pt-4">
                    {edu.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
                          aria-hidden="true"
                        />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
