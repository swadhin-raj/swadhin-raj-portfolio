import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  Cpu,
  FileDown,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { profileData } from '../data/profile';
import { useReducedMotionPreference } from '../hooks/useReducedMotion';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { NeuralCanvas } from './NeuralCanvas';

export function Hero() {
  const reducedMotion = useReducedMotionPreference();

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero"
      className="neural-grid-bg relative flex min-h-screen flex-col justify-between overflow-hidden pt-24 pb-10 sm:pt-28 sm:pb-12"
    >
      <NeuralCanvas />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_30%,rgba(0,229,255,0.08),transparent_48%),radial-gradient(circle_at_20%_80%,rgba(139,92,246,0.07),transparent_45%)]"
      />

      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Identity & Pitch */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--bg-glass)] px-3.5 py-1.5 backdrop-blur-md"
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent-primary)]" aria-hidden="true" />
              <span className="font-mono-tech text-[11px] font-medium tracking-wider text-[var(--accent-primary)] uppercase sm:text-xs">
                AI/ML Engineer
              </span>
              <span className="hidden text-[var(--text-muted)] sm:inline" aria-hidden="true">
                •
              </span>
              <span className="hidden font-mono-tech text-xs text-[var(--text-secondary)] sm:inline">
                Generative AI &amp; Cybersecurity
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] uppercase sm:text-6xl lg:text-7xl lg:leading-[1.03]"
            >
              {profileData.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 font-display text-xl font-semibold tracking-tight text-[var(--accent-primary)] sm:text-2xl lg:text-[1.75rem]"
            >
              {profileData.tagline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
            >
              {profileData.introduction}
            </motion.p>

            {/* Verified Academic Context Strip */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--text-secondary)] sm:text-sm"
            >
              <span className="inline-flex items-center gap-1.5">
                <Cpu className="h-3.5 w-3.5 text-[var(--accent-secondary)]" aria-hidden="true" />
                {profileData.academicInstitution}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BrainCircuit className="h-3.5 w-3.5 text-[var(--accent-violet)]" aria-hidden="true" />
                {profileData.degree}
              </span>
            </motion.div>

            {/* Action Controls */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.36 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-3 text-sm font-semibold text-slate-950 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
              >
                View Projects
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('neural-map')}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] backdrop-blur-md transition-colors hover:border-[var(--border-accent)] hover:text-[var(--accent-primary)]"
              >
                Explore Neural Map
              </button>

              {profileData.resumeUrl && (
                <a
                  href={profileData.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-accent)] bg-[var(--badge-bg)] px-5 py-3 text-sm font-semibold text-[var(--badge-text)] transition-transform hover:-translate-y-0.5"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  Download Resume
                </a>
              )}

              <a
                href={profileData.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]"
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub
              </a>

              {profileData.linkedinUrl && (
                <a
                  href={profileData.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  LinkedIn
                </a>
              )}
            </motion.div>
          </div>

          {/* Right Composition: Portrait (when supplied) OR Neural Interface Core */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="surface-panel relative mx-auto max-w-md rounded-3xl p-6 sm:p-7">
              <div className="mb-5 flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-emerald)]" />
                  <span className="font-mono-tech text-[11px] tracking-wider text-[var(--text-secondary)] uppercase">
                    NEURAL WORKSPACE // ACTIVE
                  </span>
                </div>
                <span className="font-mono-tech text-[11px] text-[var(--accent-primary)]">
                  {profileData.academicPeriod}
                </span>
              </div>

              {profileData.portraitUrl ? (
                <div className="relative overflow-hidden rounded-2xl border border-[var(--border-accent)] bg-[var(--bg-secondary)]">
                  <img
                    src={profileData.portraitUrl}
                    alt={`${profileData.name} — ${profileData.title}`}
                    className="aspect-[4/5] w-full object-cover object-top"
                  />
                </div>
              ) : (
                <div className="relative flex aspect-[4/3.6] flex-col items-center justify-center overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6">
                  <svg
                    viewBox="0 0 280 240"
                    className="h-full w-full max-w-[280px]"
                    aria-hidden="true"
                  >
                    <circle
                      cx="140"
                      cy="120"
                      r="94"
                      fill="none"
                      stroke="var(--border-subtle)"
                      strokeDasharray="4 6"
                      strokeWidth="1.2"
                    />
                    <circle
                      cx="140"
                      cy="120"
                      r="68"
                      fill="none"
                      stroke="var(--accent-primary)"
                      strokeOpacity="0.4"
                      strokeDasharray="16 10"
                      strokeWidth="1.5"
                    >
                      {!reducedMotion && (
                        <animateTransform
                          attributeName="transform"
                          type="rotate"
                          from="0 140 120"
                          to="360 140 120"
                          dur="28s"
                          repeatCount="indefinite"
                        />
                      )}
                    </circle>
                    <circle
                      cx="140"
                      cy="120"
                      r="44"
                      fill="none"
                      stroke="var(--accent-violet)"
                      strokeOpacity="0.48"
                      strokeDasharray="10 6"
                      strokeWidth="1.3"
                    >
                      {!reducedMotion && (
                        <animateTransform
                          attributeName="transform"
                          type="rotate"
                          from="360 140 120"
                          to="0 140 120"
                          dur="20s"
                          repeatCount="indefinite"
                        />
                      )}
                    </circle>

                    <line
                      x1="140"
                      y1="120"
                      x2="72"
                      y2="52"
                      stroke="var(--accent-primary)"
                      strokeOpacity="0.4"
                      strokeWidth="1.2"
                    />
                    <line
                      x1="140"
                      y1="120"
                      x2="212"
                      y2="58"
                      stroke="var(--accent-violet)"
                      strokeOpacity="0.4"
                      strokeWidth="1.2"
                    />
                    <line
                      x1="140"
                      y1="120"
                      x2="66"
                      y2="184"
                      stroke="var(--accent-secondary)"
                      strokeOpacity="0.4"
                      strokeWidth="1.2"
                    />
                    <line
                      x1="140"
                      y1="120"
                      x2="210"
                      y2="186"
                      stroke="var(--accent-emerald)"
                      strokeOpacity="0.4"
                      strokeWidth="1.2"
                    />

                    <circle cx="72" cy="52" r="5" fill="var(--accent-primary)" />
                    <circle cx="212" cy="58" r="5" fill="var(--accent-violet)" />
                    <circle cx="66" cy="184" r="5" fill="var(--accent-secondary)" />
                    <circle cx="210" cy="186" r="5" fill="var(--accent-emerald)" />

                    <circle
                      cx="140"
                      cy="120"
                      r="26"
                      fill="var(--bg-elevated)"
                      stroke="var(--accent-primary)"
                      strokeWidth="2"
                    />
                    <text
                      x="140"
                      y="126"
                      textAnchor="middle"
                      fill="var(--text-primary)"
                      fontSize="16"
                      fontWeight="700"
                      fontFamily="Space Grotesk, sans-serif"
                      letterSpacing="1.5"
                    >
                      {profileData.monogram}
                    </text>
                  </svg>

                  <div className="pointer-events-none absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-glass-strong)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)]">
                    <BrainCircuit className="h-3 w-3 text-[var(--accent-primary)]" />
                    AI / ML
                  </div>
                  <div className="pointer-events-none absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-glass-strong)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)]">
                    <Sparkles className="h-3 w-3 text-[var(--accent-violet)]" />
                    Gen AI
                  </div>
                  <div className="pointer-events-none absolute bottom-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-glass-strong)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)]">
                    <Cpu className="h-3 w-3 text-[var(--accent-secondary)]" />
                    Engineering
                  </div>
                  <div className="pointer-events-none absolute right-3.5 bottom-3.5 inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-glass-strong)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)]">
                    <ShieldCheck className="h-3 w-3 text-[var(--accent-emerald)]" />
                    Security
                  </div>
                </div>
              )}

              <div className="mt-5 grid grid-cols-3 gap-2.5">
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3">
                  <div className="font-mono-tech text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                    Track
                  </div>
                  <div className="mt-1 text-xs font-semibold text-[var(--text-primary)]">
                    CSE (AI &amp; ML)
                  </div>
                </div>
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3">
                  <div className="font-mono-tech text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                    Semester
                  </div>
                  <div className="mt-1 text-xs font-semibold text-[var(--text-primary)]">
                    {profileData.currentSemester}
                  </div>
                </div>
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3">
                  <div className="font-mono-tech text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                    CGPA
                  </div>
                  <div className="mt-1 font-mono-tech text-xs font-semibold text-[var(--accent-primary)]">
                    {profileData.currentCgpa}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="relative z-10 mt-8 flex justify-center"
      >
        <button
          type="button"
          onClick={() => scrollToSection('about')}
          aria-label="Scroll to About Me section"
          className="group inline-flex flex-col items-center gap-2 text-xs font-medium tracking-widest text-[var(--text-secondary)] uppercase transition-colors hover:text-[var(--accent-primary)]"
        >
          <span className="font-mono-tech text-[10px]">Scroll to explore</span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass)] group-hover:border-[var(--border-accent)]"
          >
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </motion.span>
        </button>
      </motion.div>
    </section>
  );
}
