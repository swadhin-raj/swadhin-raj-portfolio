import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Code2,
  Database,
  Layout,
  Server,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { useState } from 'react';
import { portfolioData } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  frontend: Layout,
  backend: Server,
  languages: Code2,
  databases: Database,
  tools: Wrench,
  aiml: BrainCircuit,
};

export function Skills() {
  const [selectedGroup, setSelectedGroup] = useState<string>('all');

  const visibleGroups =
    selectedGroup === 'all'
      ? portfolioData.skillGroups
      : portfolioData.skillGroups.filter((group) => group.id === selectedGroup);

  return (
    <section id="skills" className="scroll-mt-20 border-b border-white/8 bg-[#11131A]/35 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Stack"
          title="Skills & Core Technologies"
          description="Organized across full-stack web engineering, programming languages, databases, tooling, and AI/ML foundations without fabricated proficiency ratings."
        />

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter skills by domain"
          className="mb-8 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedGroup === 'all'}
            onClick={() => setSelectedGroup('all')}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              selectedGroup === 'all'
                ? 'bg-[#8B5CF6] text-white shadow-[0_8px_24px_-8px_rgba(139,92,246,0.8)]'
                : 'border border-white/10 bg-[#11131A] text-[#A1A1AA] hover:border-white/25 hover:text-white'
            }`}
          >
            All Categories
          </button>

          {portfolioData.skillGroups.map((group) => {
            const active = selectedGroup === group.id;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedGroup(group.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  active
                    ? 'bg-[#8B5CF6] text-white shadow-[0_8px_24px_-8px_rgba(139,92,246,0.8)]'
                    : 'border border-white/10 bg-[#11131A] text-[#A1A1AA] hover:border-white/25 hover:text-white'
                }`}
              >
                {group.title}
              </button>
            );
          })}
        </div>

        {/* Categorized Skill Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleGroups.map((group, idx) => {
            const Icon = CATEGORY_ICONS[group.id] ?? Code2;
            const accentTone = idx % 2 === 0 ? 'text-[#8B5CF6]' : 'text-[#38BDF8]';

            return (
              <motion.article
                key={group.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: idx * 0.04 }}
                className="surface-card surface-card-hover flex flex-col rounded-2xl p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#08090D]">
                    <Icon className={`h-5 w-5 ${accentTone}`} />
                  </div>
                  <span className="rounded-full border border-white/10 bg-[#08090D] px-2.5 py-1 font-mono text-[11px] text-[#A1A1AA]">
                    {group.skills.length} items
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold text-white">{group.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                  {group.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-white/8 pt-4">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-[#08090D] px-2.5 py-1.5 font-mono text-xs text-white transition hover:border-[#38BDF8]/50 hover:text-[#38BDF8]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
