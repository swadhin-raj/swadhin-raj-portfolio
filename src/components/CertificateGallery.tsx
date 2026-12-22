import { AnimatePresence, motion } from 'framer-motion';
import { Award, Building2, CheckCircle2, Maximize2, ShieldCheck, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { certificationsData } from '../data/certifications';
import type { CertificationItem } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

export function CertificateGallery() {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCert]);

  return (
    <section
      id="certifications"
      className="relative border-t border-[var(--border-subtle)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="07"
          eyebrow="VERIFIED CREDENTIALS"
          title="Certifications & Achievements."
          subtitle="Verified training credentials and an extensible archive ready for upcoming AI, cloud, and cybersecurity certifications."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-6 lg:col-span-7">
            {certificationsData.map((cert, idx) => (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="surface-panel surface-panel-interactive animated-border-card flex flex-col justify-between rounded-3xl p-6 sm:flex-row sm:items-center sm:gap-6"
              >
                <div className="mb-4 shrink-0 sm:mb-0">
                  {cert.imageUrl ? (
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      aria-label={`View full-size ${cert.title}`}
                      className="group relative block h-36 w-full overflow-hidden rounded-2xl border border-[var(--border-accent)] bg-[var(--bg-secondary)] sm:w-48"
                    >
                      <img
                        src={cert.imageUrl}
                        alt={`${cert.title} issued by ${cert.issuer}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-lg bg-slate-950/80 px-2 py-1 font-mono-tech text-[10px] text-white">
                        <Maximize2 className="h-3 w-3" aria-hidden="true" />
                        Inspect
                      </span>
                    </button>
                  ) : (
                    <div className="flex h-36 w-full flex-col items-center justify-center rounded-2xl border border-[var(--border-accent)] bg-[var(--bg-secondary)] p-4 text-center sm:w-48">
                      <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--badge-bg)] text-[var(--accent-primary)]">
                        <Award className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono-tech text-[10px] font-semibold tracking-wider text-[var(--accent-primary)] uppercase">
                        Verified Credential
                      </span>
                      <span className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
                        {cert.issuer}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex-1">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold text-[var(--accent-emerald)]">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      Confirmed
                    </span>
                    {cert.duration && (
                      <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                        {cert.duration}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                    {cert.title}
                  </h3>

                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[var(--text-secondary)]">
                    <span className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)]">
                      <Building2 className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                      {cert.issuer}
                    </span>
                    {cert.location && <span>{cert.location}</span>}
                  </div>

                  <p className="mt-2 text-xs text-[var(--text-secondary)] sm:text-sm">
                    Domain: <span className="font-medium text-[var(--text-primary)]">{cert.domain}</span>
                  </p>

                  {(cert.date || cert.credentialId) && (
                    <div className="mt-3 flex flex-wrap gap-3 font-mono-tech text-xs text-[var(--text-muted)]">
                      {cert.date && <span>Issued: {cert.date}</span>}
                      {cert.credentialId && <span>ID: {cert.credentialId}</span>}
                    </div>
                  )}

                  {cert.imageUrl && (
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="mt-4 inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-accent)] bg-[var(--badge-bg)] px-3.5 py-2 text-xs font-semibold text-[var(--badge-text)]"
                    >
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Full-Size Preview
                    </button>
                  )}
                </div>
              </motion.article>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="surface-panel flex flex-col justify-between rounded-3xl p-6 sm:p-7 lg:col-span-5"
          >
            <div>
              <div className="mb-3 inline-flex items-center gap-2 font-mono-tech text-xs text-[var(--accent-violet)] uppercase">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Credential Integrity Policy
              </div>
              <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Verified-Only Achievement Registry
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                Only verified credentials with confirmed issuing organisations are published here. As
                additional certifications across AI/ML, cloud platforms, and cybersecurity are
                completed and verified, they appear automatically in this archive.
              </p>
            </div>

            <div className="mt-6 space-y-2.5 border-t border-[var(--border-subtle)] pt-4">
              <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
                <span>Published Verified Certificates</span>
                <span className="font-mono-tech font-semibold text-[var(--accent-primary)]">
                  {certificationsData.length}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
                <span>Active Academic Track</span>
                <span className="font-mono-tech font-medium text-[var(--text-primary)]">
                  B.Tech CSE (AI &amp; ML)
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {selectedCert?.imageUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedCert.title} full preview`}
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="surface-elevated relative max-h-[90vh] max-w-4xl overflow-hidden rounded-3xl p-4 sm:p-6"
            >
              <div className="mb-3 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    {selectedCert.title}
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)]">{selectedCert.issuer}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close certificate preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <img
                src={selectedCert.imageUrl}
                alt={`${selectedCert.title} full certificate`}
                className="max-h-[75vh] w-full rounded-2xl object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
