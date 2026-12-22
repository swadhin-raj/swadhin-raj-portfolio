import { AnimatePresence, motion } from 'framer-motion';
import { Award, Building2, Clock, Eye, MapPin, Sparkles, X } from 'lucide-react';
import { useState } from 'react';
import { experienceData } from '../data/experience';
import { SectionHeader } from './SectionHeader';

export function ExperienceTimeline() {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  return (
    <section
      id="experience"
      className="relative border-t border-[var(--border-subtle)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          eyebrow="INTERNSHIP & PRACTICAL TRAINING"
          title="Applied Experience Timeline."
          subtitle="Verified industry training in Generative Artificial Intelligence."
        />

        <div className="relative mx-auto max-w-4xl">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-4 w-px bg-gradient-to-b from-[var(--accent-primary)] via-[var(--accent-violet)] to-transparent sm:left-6"
          />

          <div className="space-y-8">
            {experienceData.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative pl-12 sm:pl-16"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-6 left-[9px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[var(--accent-primary)] bg-[var(--bg-primary)] sm:left-[17px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
                </span>

                <div className="surface-panel surface-panel-interactive rounded-3xl p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
                    <div>
                      <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--badge-bg)] px-3 py-1 font-mono-tech text-[11px] font-medium text-[var(--badge-text)]">
                        <Sparkles className="h-3 w-3" aria-hidden="true" />
                        GENERATIVE AI INTERNSHIP
                      </div>
                      <h3 className="font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                        {item.domain}
                      </h3>
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-[var(--text-secondary)]">
                        <span className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)]">
                          <Building2
                            className="h-4 w-4 text-[var(--accent-primary)]"
                            aria-hidden="true"
                          />
                          {item.organisation}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin
                            className="h-4 w-4 text-[var(--accent-secondary)]"
                            aria-hidden="true"
                          />
                          {item.location}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col items-start gap-2 sm:items-end">
                      <span className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 font-mono-tech text-xs font-semibold text-[var(--text-primary)]">
                        <Clock className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                        {item.duration}
                      </span>
                      {item.period && (
                        <span className="font-mono-tech text-xs text-[var(--text-secondary)]">
                          {item.period}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
                      <div className="font-mono-tech text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                        Organisation
                      </div>
                      <div className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                        {item.organisation}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
                      <div className="font-mono-tech text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                        Focus Domain
                      </div>
                      <div className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                        {item.domain}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
                      <div className="font-mono-tech text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                        Credential Status
                      </div>
                      <div className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-emerald)]">
                        <Award className="h-4 w-4" aria-hidden="true" />
                        {item.certificateAvailable ? 'Certificate Available' : 'Completed'}
                      </div>
                    </div>
                  </div>

                  {item.skillsGained.length > 0 && (
                    <div className="mt-5">
                      <div className="mb-2 font-mono-tech text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                        Confirmed Skills Gained
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {item.skillsGained.map((skill) => (
                          <span
                            key={skill}
                            className="tech-pill rounded-lg px-3 py-1 font-mono-tech text-xs"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {item.certificateImageUrl && (
                    <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
                      <button
                        type="button"
                        onClick={() => setPreviewUrl(item.certificateImageUrl)}
                        className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-accent)] bg-[var(--badge-bg)] px-4 py-2 text-xs font-semibold text-[var(--badge-text)] transition-transform hover:-translate-y-0.5"
                      >
                        <Eye className="h-4 w-4" aria-hidden="true" />
                        Preview Internship Certificate
                      </button>
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {previewUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewUrl(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Internship certificate preview"
              onClick={(e) => e.stopPropagation()}
              className="surface-elevated relative max-h-[90vh] max-w-3xl overflow-hidden rounded-3xl p-4"
            >
              <button
                type="button"
                onClick={() => setPreviewUrl(null)}
                aria-label="Close certificate preview"
                className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass-strong)] text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
              <img
                src={previewUrl}
                alt="NIELIT Patna Generative AI Internship Certificate"
                className="max-h-[82vh] w-auto rounded-2xl object-contain"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
