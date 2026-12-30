import { motion } from 'framer-motion';
import { Award, Briefcase, Cpu, GraduationCap, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

const PROFILE_CARDS = [
  {
    icon: GraduationCap,
    label: 'Degree',
    value: 'B.Tech CSE (AI & ML)',
    sub: 'Government Engineering College Jamui',
    accent: 'text-[#38BDF8]',
  },
  {
    icon: Cpu,
    label: 'University',
    value: 'Bihar Engineering University',
    sub: '4th Semester • CGPA 7.78',
    accent: 'text-[#8B5CF6]',
  },
  {
    icon: Briefcase,
    label: 'Internship',
    value: 'InternMitra Pvt. Ltd.',
    sub: 'Industry Software Exposure',
    accent: 'text-[#38BDF8]',
  },
  {
    icon: Award,
    label: 'Campus Leadership',
    value: 'Media Lead — IGNITE Club',
    sub: 'Government Engineering College Jamui',
    accent: 'text-[#8B5CF6]',
  },
] as const;

export function About() {
  const { identity } = portfolioData;

  return (
    <section id="about" className="scroll-mt-20 border-b border-white/8 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Engineering Mindset. Academic Focus."
          description="Combining full-stack software fundamentals with an undergraduate specialization in Artificial Intelligence & Machine Learning."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.45 }}
            className="surface-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-white/8 pb-4">
              <div className="flex items-center gap-2 text-xs font-medium text-[#A1A1AA]">
                <MapPin className="h-3.5 w-3.5 text-[#38BDF8]" />
                <span>{identity.location}</span>
              </div>
              <span className="rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-3 py-1 font-mono text-[11px] text-[#C4B5FD]">
                {identity.title}
              </span>
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              {identity.aboutParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7 border-t border-white/8 pt-5">
              <p className="mb-3 font-mono text-xs uppercase tracking-wider text-white">
                Core Technical Interests
              </p>
              <div className="flex flex-wrap gap-2">
                {identity.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-lg border border-white/10 bg-[#08090D] px-3 py-1.5 text-xs font-medium text-white transition hover:border-[#38BDF8]/40"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Highlight Cards Column */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {PROFILE_CARDS.map((card, index) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="surface-card surface-card-hover flex items-start gap-4 rounded-2xl p-5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#08090D]">
                    <Icon className={`h-5 w-5 ${card.accent}`} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                      {card.label}
                    </p>
                    <h3 className="mt-0.5 text-base font-bold text-white">{card.value}</h3>
                    <p className="mt-1 text-xs text-[#A1A1AA]">{card.sub}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
