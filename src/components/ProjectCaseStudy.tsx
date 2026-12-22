import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Layers,
  Target,
  Workflow,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ProjectItem } from '../types/portfolio';
import { GitHubIcon } from './BrandIcons';

interface ProjectCaseStudyProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectCaseStudy({ project, onClose }: ProjectCaseStudyProps) {
  return (
    <AnimatePresence>
      {project && <CaseStudyDialog key={project.id} project={project} onClose={onClose} />}
    </AnimatePresence>
  );
}

function CaseStudyDialog({ project, onClose }: { project: ProjectItem; onClose: () => void }) {
  const [selectedRoleIdx, setSelectedRoleIdx] = useState(0);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-3 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 18, scale: 0.98 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="surface-elevated relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl p-6 sm:p-8"
      >
        <div className="sticky top-0 z-10 -mx-6 -mt-6 mb-6 flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] bg-[var(--bg-glass-strong)] px-6 py-5 backdrop-blur-xl sm:-mx-8 sm:-mt-8 sm:px-8">
          <div>
            <div className="mb-1.5 flex flex-wrap items-center gap-2">
              <span className="font-mono-tech text-xs font-semibold text-[var(--accent-primary)]">
                CASE STUDY // {project.number}
              </span>
              <span className="tech-pill rounded-full px-2.5 py-0.5 font-mono-tech text-[11px]">
                {project.category}
              </span>
            </div>
            <h2
              id="case-study-title"
              className="font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl"
            >
              {project.title}
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">{project.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-accent)] hover:text-[var(--accent-primary)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-8">
          {(project.liveUrl || project.repoUrl) && (
            <div className="flex flex-wrap gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-slate-950"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  Open Live Application
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-accent)]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  View GitHub Repository
                </a>
              )}
            </div>
          )}

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5">
              <h3 className="mb-2.5 flex items-center gap-2 font-display text-base font-bold text-[var(--text-primary)]">
                <AlertCircle className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                Problem Statement
              </h3>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.caseStudy.problemStatement}
              </p>
            </section>

            <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5">
              <h3 className="mb-2.5 flex items-center gap-2 font-display text-base font-bold text-[var(--text-primary)]">
                <Target className="h-4 w-4 text-[var(--accent-violet)]" aria-hidden="true" />
                Project Objectives
              </h3>
              <ul className="space-y-2">
                {project.caseStudy.objectives.map((obj) => (
                  <li
                    key={obj}
                    className="flex items-start gap-2 text-sm leading-relaxed text-[var(--text-secondary)]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {project.visionXRoles && project.visionXWorkflow && (
            <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 sm:p-6">
              <h3 className="mb-4 font-display text-lg font-bold text-[var(--text-primary)]">
                Platform Stakeholder Experiences &amp; Workflow
              </h3>

              <div className="mb-4 flex flex-wrap gap-2">
                {project.visionXRoles.map((item, idx) => (
                  <button
                    key={item.role}
                    type="button"
                    onClick={() => setSelectedRoleIdx(idx)}
                    className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                      selectedRoleIdx === idx
                        ? 'border-[var(--border-accent)] bg-[var(--badge-bg)] text-[var(--text-primary)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {item.role}
                  </button>
                ))}
              </div>

              <div className="mb-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
                <div className="text-sm font-bold text-[var(--text-primary)]">
                  {project.visionXRoles[selectedRoleIdx]?.headline}
                </div>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {project.visionXRoles[selectedRoleIdx]?.summary}
                </p>
                <ul className="mt-3 space-y-1.5">
                  {project.visionXRoles[selectedRoleIdx]?.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-start gap-2 text-xs text-[var(--text-secondary)] sm:text-sm"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-5">
                {project.visionXWorkflow.map((wf) => (
                  <div
                    key={wf.stage}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3"
                  >
                    <div className="font-mono-tech text-[11px] font-bold text-[var(--accent-primary)]">
                      STAGE {wf.stage}
                    </div>
                    <div className="mt-1 text-xs font-semibold text-[var(--text-primary)]">
                      {wf.title}
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-[var(--text-secondary)]">
                      {wf.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section>
            <h3 className="mb-4 flex items-center gap-2 font-display text-lg font-bold text-[var(--text-primary)]">
              <Workflow className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
              Methodology
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {project.caseStudy.methodology.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4"
                >
                  <span className="font-mono-tech text-xs font-bold text-[var(--accent-primary)]">
                    STEP {item.step}
                  </span>
                  <h4 className="mt-1 font-display text-sm font-bold text-[var(--text-primary)]">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5">
              <h3 className="mb-2 flex items-center gap-2 font-display text-base font-bold text-[var(--text-primary)]">
                <Layers className="h-4 w-4 text-[var(--accent-secondary)]" aria-hidden="true" />
                {project.caseStudy.modelOrArchitecture.heading}
              </h3>
              <p className="mb-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.caseStudy.modelOrArchitecture.description}
              </p>
              <ul className="space-y-2">
                {project.caseStudy.modelOrArchitecture.points.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-secondary)]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5">
              <h3 className="mb-2 font-display text-base font-bold text-[var(--text-primary)]">
                {project.caseStudy.implementation.heading}
              </h3>
              <p className="mb-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.caseStudy.implementation.description}
              </p>
              <ul className="space-y-2">
                {project.caseStudy.implementation.highlights.map((hl) => (
                  <li
                    key={hl}
                    className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-violet)]" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5">
            <h3 className="mb-4 font-display text-base font-bold text-[var(--text-primary)]">
              Results &amp; Honest Limitations
            </h3>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <div className="mb-2 font-mono-tech text-xs font-semibold text-[var(--accent-emerald)] uppercase">
                  Observed Capabilities
                </div>
                <ul className="space-y-2">
                  {project.caseStudy.resultsAndLimitations.observations.map((obs) => (
                    <li
                      key={obs}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-emerald)]"
                        aria-hidden="true"
                      />
                      <span>{obs}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="mb-2 font-mono-tech text-xs font-semibold text-[var(--text-muted)] uppercase">
                  Scope Boundaries &amp; Limitations
                </div>
                <ul className="space-y-2">
                  {project.caseStudy.resultsAndLimitations.limitations.map((lim) => (
                    <li
                      key={lim}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--text-muted)]" />
                      <span>{lim}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </div>
      </motion.div>
    </motion.div>
  );
}
