import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  Mail,
  MapPin,
  Terminal,
} from 'lucide-react';
import { useState } from 'react';
import { profileData } from '../data/profile';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { SectionHeader } from './SectionHeader';

export function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    if (!profileData.email) return;
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback ignored if clipboard permissions are blocked
    }
  };

  return (
    <section
      id="contact"
      className="neural-grid-bg relative border-t border-[var(--border-subtle)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="09"
          eyebrow="DIRECT DISPATCH"
          title="Connect & Collaborate."
          subtitle="Open to technical collaboration, AI/ML research discussions, and engineering opportunities."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="surface-panel flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--badge-bg)] px-3.5 py-1 font-mono-tech text-xs font-medium text-[var(--badge-text)]">
                <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                VERIFIED CONTACT CHANNELS
              </div>

              <h3 className="font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                Let&apos;s build intelligent, secure systems together.
              </h3>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Explore active repositories, code experiments, and technical work directly on GitHub.
                {(!profileData.email || !profileData.linkedinUrl) &&
                  ' Additional direct communication channels will appear here once configured.'}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <a
                href={profileData.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-xl bg-[var(--accent-primary)] px-5 py-3 text-sm font-semibold text-slate-950 transition-transform hover:-translate-y-0.5"
              >
                <GitHubIcon className="h-4 w-4" />
                Connect on GitHub
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              {profileData.linkedinUrl && (
                <a
                  href={profileData.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-accent)] bg-[var(--badge-bg)] px-5 py-3 text-sm font-semibold text-[var(--badge-text)] transition-transform hover:-translate-y-0.5"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  LinkedIn Profile
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}

              {profileData.resumeUrl && (
                <a
                  href={profileData.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-accent)]"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  Download Resume
                </a>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="space-y-4 lg:col-span-5"
          >
            <a
              href={profileData.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-panel surface-panel-interactive flex items-center justify-between gap-4 rounded-2xl p-5"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--badge-bg)] text-[var(--accent-primary)]">
                  <GitHubIcon className="h-5 w-5" />
                </span>
                <div>
                  <div className="font-mono-tech text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                    GitHub Repository Hub
                  </div>
                  <div className="font-display text-base font-bold text-[var(--text-primary)]">
                    @{profileData.githubHandle}
                  </div>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
            </a>

            {profileData.email && (
              <div className="surface-panel flex items-center justify-between gap-3 rounded-2xl p-5">
                <a
                  href={`mailto:${profileData.email}`}
                  className="flex min-w-0 flex-1 items-center gap-3.5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--accent-primary)]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-mono-tech text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                      Email Address
                    </div>
                    <div className="truncate font-display text-sm font-bold text-[var(--text-primary)] sm:text-base">
                      {profileData.email}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-accent)]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[var(--accent-emerald)]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            )}

            {profileData.linkedinUrl && (
              <a
                href={profileData.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-panel surface-panel-interactive flex items-center justify-between gap-4 rounded-2xl p-5"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--accent-secondary)]">
                    <LinkedInIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="font-mono-tech text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                      LinkedIn
                    </div>
                    <div className="font-display text-base font-bold text-[var(--text-primary)]">
                      Connect Professionally
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
              </a>
            )}

            <div className="surface-panel rounded-2xl p-5">
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--accent-emerald)]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <div className="font-mono-tech text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                    Academic Base
                  </div>
                  <div className="mt-0.5 font-display text-base font-bold text-[var(--text-primary)]">
                    {profileData.academicInstitution}
                  </div>
                  <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                    Jamui, {profileData.location} • {profileData.degree}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
