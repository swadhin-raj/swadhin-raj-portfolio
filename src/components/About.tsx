import { motion } from 'framer-motion';
import { Award, BookOpen, Compass, Cpu, GraduationCap, MapPin, Shield } from 'lucide-react';
import { profileData } from '../data/profile';
import { SectionHeader } from './SectionHeader';

const ACCENT_MAP = {
  cyan: {
    border: 'border-cyan-500/25',
    iconBg: 'bg-cyan-500/10 text-[var(--accent-primary)]',
  },
  violet: {
    border: 'border-violet-500/25',
    iconBg: 'bg-violet-500/10 text-[var(--accent-violet)]',
  },
  emerald: {
    border: 'border-emerald-500/25',
    iconBg: 'bg-emerald-500/10 text-[var(--accent-emerald)]',
  },
  blue: {
    border: 'border-blue-500/25',
    iconBg: 'bg-blue-500/10 text-[var(--accent-secondary)]',
  },
} as const;

export function About() {
  return (
    <section id="about" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="IDENTITY & ENGINEERING PROFILE"
          title="Where Intelligent Modeling Meets Secure Architecture."
          subtitle="Academic background, technical direction, and the engineering philosophy shaping my work."
        />

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Identity Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="surface-panel rounded-3xl p-6 sm:p-7 lg:col-span-5"
          >
            {profileData.portraitUrl ? (
              <div className="mb-6 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                <img
                  src={profileData.portraitUrl}
                  alt={`${profileData.name} engineering portrait`}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover object-top"
                />
              </div>
            ) : (
              <div className="mb-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--border-accent)] bg-[var(--badge-bg)] font-display text-lg font-bold text-[var(--accent-primary)]">
                      {profileData.monogram}
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                        {profileData.name}
                      </h3>
                      <p className="font-mono-tech text-xs text-[var(--accent-primary)]">
                        {profileData.title}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--text-secondary)]">
                    {profileData.academicPeriod}
                  </span>
                </div>
              </div>
            )}

            <div className="space-y-3.5">
              <div className="flex items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5">
                <GraduationCap
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                  aria-hidden="true"
                />
                <div>
                  <div className="font-mono-tech text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                    Degree Program
                  </div>
                  <div className="mt-0.5 text-sm font-semibold text-[var(--text-primary)]">
                    {profileData.degree}
                  </div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    {profileData.academicInstitution}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5">
                  <div className="flex items-center gap-1.5 font-mono-tech text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                    <BookOpen className="h-3 w-3 text-[var(--accent-secondary)]" aria-hidden="true" />
                    Current Standing
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                    {profileData.currentSemester}
                  </div>
                </div>

                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5">
                  <div className="flex items-center gap-1.5 font-mono-tech text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                    <Award className="h-3 w-3 text-[var(--accent-violet)]" aria-hidden="true" />
                    Current CGPA
                  </div>
                  <div className="mt-1 font-mono-tech text-sm font-bold text-[var(--accent-primary)]">
                    {profileData.currentCgpa}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5">
                <MapPin className="h-4 w-4 shrink-0 text-[var(--accent-emerald)]" aria-hidden="true" />
                <div>
                  <div className="font-mono-tech text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                    Location
                  </div>
                  <div className="text-sm font-medium text-[var(--text-primary)]">
                    Jamui, {profileData.location}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Editorial Narrative + Pillar Grid */}
          <div className="space-y-6 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="surface-panel rounded-3xl p-6 sm:p-8"
            >
              <div className="mb-4 flex items-center gap-2 font-mono-tech text-xs tracking-wider text-[var(--accent-primary)] uppercase">
                <Compass className="h-4 w-4" aria-hidden="true" />
                Engineering Trajectory &amp; Career Direction
              </div>
              <div className="space-y-4 text-base leading-relaxed text-[var(--text-secondary)]">
                {profileData.editorialBio.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </motion.div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {profileData.aboutPillars.map((pillar, idx) => {
                const style = ACCENT_MAP[pillar.accent];
                return (
                  <motion.div
                    key={pillar.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                    className={`surface-panel surface-panel-interactive animated-border-card rounded-2xl p-5 ${style.border}`}
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <span className="font-mono-tech text-[11px] tracking-wider text-[var(--text-muted)]">
                        {pillar.label}
                      </span>
                      <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${style.iconBg}`}>
                        {pillar.accent === 'emerald' ? (
                          <Shield className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Cpu className="h-4 w-4" aria-hidden="true" />
                        )}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {pillar.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
