import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function Education() {
  return (
    <section id="education" className="scroll-mt-20 border-b border-white/8 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Academic Foundation"
          title="Education"
          description="Undergraduate specialization in Computer Science and Engineering (AI & ML) alongside documented academic milestones."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {portfolioData.education.map((edu, index) => {
            const isPrimary = index === 0;
            return (
              <motion.article
                key={edu.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className={`surface-card surface-card-hover rounded-2xl p-6 sm:p-7 ${
                  isPrimary ? 'lg:col-span-12' : 'lg:col-span-6'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#08090D] ${
                        isPrimary ? 'text-[#38BDF8]' : 'text-[#8B5CF6]'
                      }`}
                    >
                      {isPrimary ? (
                        <GraduationCap className="h-6 w-6" />
                      ) : (
                        <BookOpen className="h-5 w-5" />
                      )}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md border border-[#8B5CF6]/35 bg-[#8B5CF6]/12 px-2.5 py-0.5 font-mono text-[11px] text-[#C4B5FD]">
                          {edu.period}
                        </span>
                        <span className="rounded-md border border-white/10 bg-[#08090D] px-2.5 py-0.5 font-mono text-[11px] text-[#A1A1AA]">
                          {edu.status}
                        </span>
                      </div>

                      <h3 className="mt-2.5 text-xl font-bold text-white">{edu.degree}</h3>
                      <p className="mt-1 text-sm font-medium text-[#38BDF8]">
                        {edu.institution}
                        {edu.university ? ` • ${edu.university}` : ''}
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-[#A1A1AA]">
                        <MapPin className="h-3.5 w-3.5" />
                        {edu.location}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#38BDF8]/30 bg-[#08090D] px-4 py-3 text-right">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                      {edu.metricLabel}
                    </p>
                    <p className="mt-0.5 text-xl font-extrabold text-white">{edu.metricValue}</p>
                  </div>
                </div>

                <ul className="mt-5 space-y-1.5 border-t border-white/8 pt-4 text-sm text-[#A1A1AA]">
                  {edu.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
