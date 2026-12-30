import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, Megaphone } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 border-b border-white/8 bg-[#11131A]/35 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Experience & Leadership"
          title="Industry & Campus Journey"
          description="Verified internship and student organization leadership experience presented in a structured vertical timeline."
        />

        <div className="relative ml-3 border-l border-white/12 pl-7 sm:ml-6 sm:pl-10">
          {portfolioData.experience.map((item, idx) => {
            const Icon = item.id === 'ignite-club' ? Megaphone : Briefcase;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="relative mb-8 last:mb-0"
              >
                {/* Vertical Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[39px] top-6 flex h-6 w-6 items-center justify-center rounded-full border border-[#8B5CF6] bg-[#08090D] shadow-[0_0_16px_rgba(139,92,246,0.7)] sm:-left-[51px]"
                >
                  <span className="h-2 w-2 rounded-full bg-[#38BDF8]" />
                </span>

                <div className="surface-card surface-card-hover rounded-2xl p-6 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#08090D]">
                        <Icon className="h-5 w-5 text-[#38BDF8]" />
                      </div>
                      <div>
                        <span className="font-mono text-xs uppercase tracking-wider text-[#8B5CF6]">
                          {item.type}
                        </span>
                        <h3 className="mt-0.5 text-xl font-bold text-white">
                          {item.organization}
                        </h3>
                        <p className="text-sm font-semibold text-[#38BDF8]">{item.role}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 text-xs text-[#A1A1AA]">
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#08090D] px-3 py-1.5 font-mono">
                        <Calendar className="h-3.5 w-3.5 text-[#8B5CF6]" />
                        {item.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#08090D] px-3 py-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#38BDF8]" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
                    {item.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-[#08090D] px-2.5 py-1 font-mono text-[11px] text-white"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
