import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, MapPin, Send, Sparkles, Terminal } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  portfolioData,
  type PlaceholderDialogInfo,
  type SocialLinkConfig,
} from '../data/portfolio';
import { GitHubIcon, InstagramIcon, LinkedInIcon } from './BrandIcons';
import { ParticleCanvas } from './ParticleCanvas';

interface HeroProps {
  onOpenPlaceholder: (info: PlaceholderDialogInfo) => void;
}

const TYPING_TARGET = portfolioData.identity.typingRoles.join(' | ');

export function Hero({ onOpenPlaceholder }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [typedLength, setTypedLength] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const visibleLength = prefersReducedMotion ? TYPING_TARGET.length : typedLength;

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    let timeoutId = 0;

    if (!isDeleting && typedLength < TYPING_TARGET.length) {
      timeoutId = window.setTimeout(() => setTypedLength((len) => len + 1), 65);
    } else if (!isDeleting && typedLength === TYPING_TARGET.length) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 2400);
    } else if (isDeleting && typedLength > 0) {
      timeoutId = window.setTimeout(() => setTypedLength((len) => len - 1), 32);
    } else {
      timeoutId = window.setTimeout(() => setIsDeleting(false), 380);
    }

    return () => window.clearTimeout(timeoutId);
  }, [typedLength, isDeleting, prefersReducedMotion]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const renderSocialButton = (social: SocialLinkConfig, IconComponent: typeof GitHubIcon) => {
    if (social.url) {
      return (
        <a
          key={social.label}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.label}
          className="group inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#11131A] px-3.5 py-2 text-xs font-medium text-[#A1A1AA] transition hover:border-[#38BDF8]/50 hover:text-white"
        >
          <IconComponent className="h-4 w-4 text-[#38BDF8] transition-transform group-hover:scale-110" />
          <span>{social.label}</span>
        </a>
      );
    }

    return (
      <button
        key={social.label}
        type="button"
        onClick={() =>
          onOpenPlaceholder({
            title: `${social.label} Link Placeholder`,
            message:
              social.placeholderNote ||
              `Your ${social.label} profile URL is not added yet.`,
            configHint: `shared/portfolioData.json -> contact.${social.label.toLowerCase()}.url`,
          })
        }
        aria-label={`${social.label} (Placeholder)`}
        className="inline-flex items-center gap-2 rounded-xl border border-dashed border-white/15 bg-[#11131A]/70 px-3.5 py-2 text-xs font-medium text-[#A1A1AA] transition hover:border-[#8B5CF6]/50 hover:text-white"
      >
        <IconComponent className="h-4 w-4 text-[#8B5CF6]" />
        <span>{social.label}</span>
        <span className="rounded bg-white/8 px-1.5 py-0.5 font-mono text-[10px] text-[#A1A1AA]">
          Soon
        </span>
      </button>
    );
  };

  const { identity, contact } = portfolioData;

  return (
    <section
      id="home"
      className="bg-grid-surface relative overflow-hidden border-b border-white/8 py-20 sm:py-28"
    >
      <ParticleCanvas />

      {/* Subtle ambient accent radial blurs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-[#8B5CF6]/18 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#38BDF8]/15 blur-[120px]"
      />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Identity Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-2xl border border-white/10 bg-[#11131A]/90 px-3.5 py-1.5 sm:rounded-full">
            <span className="flex items-center gap-1.5 text-xs font-medium text-[#38BDF8]">
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              {identity.title}
            </span>
            <span className="hidden text-white/20 sm:inline">•</span>
            <span className="flex items-center gap-1 text-xs text-[#A1A1AA]">
              <MapPin className="h-3 w-3 shrink-0 text-[#8B5CF6]" />
              {identity.location}
            </span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {identity.headline}
          </h1>

          {/* Typing Role Bar */}
          <div className="mt-5 flex min-h-[2.25rem] items-center gap-2.5 font-mono text-base sm:text-lg">
            <Terminal className="h-4 w-4 shrink-0 text-[#8B5CF6]" />
            <span className="bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] bg-clip-text font-semibold text-transparent">
              {TYPING_TARGET.slice(0, visibleLength)}
            </span>
            <span
              aria-hidden="true"
              className="inline-block h-5 w-0.5 animate-pulse bg-[#38BDF8]"
            />
            <span className="sr-only">{TYPING_TARGET}</span>
          </div>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            {identity.shortIntro}
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <motion.button
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              type="button"
              onClick={() => scrollTo('projects')}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_30px_-8px_rgba(139,92,246,0.65)] transition hover:brightness-110"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" />
            </motion.button>

            <motion.button
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              type="button"
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#11131A] px-6 py-3.5 text-sm font-semibold text-white transition hover:border-[#38BDF8]/60 hover:bg-[#11131A]/80"
            >
              <Send className="h-4 w-4 text-[#38BDF8]" />
              <span>Let&apos;s Connect</span>
            </motion.button>
          </div>

          {/* Social Links */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {renderSocialButton(contact.github, GitHubIcon)}
            {renderSocialButton(contact.linkedin, LinkedInIcon)}
            {renderSocialButton(contact.instagram, InstagramIcon)}
          </div>
        </motion.div>

        {/* Right Glowing Profile Visual Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          className="flex justify-center lg:col-span-5 lg:justify-end"
        >
          <div className="relative w-full max-w-sm">
            {/* Animated outer glowing ring */}
            <div
              aria-hidden="true"
              className="absolute -inset-1 rounded-[28px] bg-gradient-to-tr from-[#8B5CF6] via-[#38BDF8]/70 to-[#8B5CF6] opacity-75 blur-lg"
            />
            <div className="relative rounded-[26px] border border-white/15 bg-[#11131A] p-3 shadow-2xl">
              <div className="relative aspect-[4/4.3] overflow-hidden rounded-2xl border border-white/10 bg-[#08090D]">
                {identity.avatarUrl ? (
                  <img
                    src={identity.avatarUrl}
                    alt={`${identity.name} profile portrait`}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-between p-6 text-center">
                    <div className="flex w-full items-center justify-between">
                      <span className="rounded-md border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#C4B5FD]">
                        Portrait Placeholder
                      </span>
                      <span className="h-2.5 w-2.5 rounded-full bg-[#38BDF8] shadow-[0_0_12px_#38BDF8]" />
                    </div>

                    <div className="relative flex flex-col items-center">
                      <div className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-[#38BDF8]/50 bg-gradient-to-br from-[#8B5CF6]/25 to-[#38BDF8]/15 shadow-[0_0_40px_-8px_rgba(56,189,248,0.55)]">
                        <span className="text-4xl font-extrabold tracking-tight text-white">
                          {identity.brandMark}
                        </span>
                      </div>
                      <p className="mt-4 text-sm font-semibold text-white">{identity.name}</p>
                      <p className="mt-1 text-xs text-[#A1A1AA]">
                        B.Tech CSE (AI &amp; ML) • GEC Jamui
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onOpenPlaceholder({
                          title: 'Profile Image Slot',
                          message: identity.avatarPlaceholderNote,
                          configHint: 'shared/portfolioData.json -> identity.avatarUrl',
                        })
                      }
                      className="w-full rounded-xl border border-white/10 bg-[#11131A] px-3 py-2 font-mono text-[11px] text-[#A1A1AA] transition hover:border-[#8B5CF6]/50 hover:text-white"
                    >
                      Configure portrait image →
                    </button>
                  </div>
                )}
              </div>

              {/* Compact Profile Telemetry Strip */}
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <div className="rounded-xl border border-white/8 bg-[#08090D] p-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                    Internship
                  </p>
                  <p className="mt-0.5 truncate text-xs font-semibold text-white">
                    InternMitra Pvt. Ltd.
                  </p>
                </div>
                <div className="rounded-xl border border-white/8 bg-[#08090D] p-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                    Leadership
                  </p>
                  <p className="mt-0.5 truncate text-xs font-semibold text-[#38BDF8]">
                    Media Lead • IGNITE
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
