import { motion } from 'framer-motion';
import {
  Atom,
  Box,
  Brain,
  Cloud,
  Code2,
  Cpu,
  GitBranch,
  Globe,
  Layers,
  Network,
  Palette,
  Radar,
  Server,
  Shield,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { skillCategories, skillsData } from '../data/skills';
import type { SkillCategory, SkillItem } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

function renderSkillIcon(iconName: SkillItem['iconName']): ReactNode {
  const iconClass = 'h-5 w-5';
  switch (iconName) {
    case 'terminal':
      return <Terminal className={iconClass} aria-hidden="true" />;
    case 'code':
      return <Code2 className={iconClass} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={iconClass} aria-hidden="true" />;
    case 'brain':
      return <Brain className={iconClass} aria-hidden="true" />;
    case 'layers':
      return <Layers className={iconClass} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case 'shield':
      return <Shield className={iconClass} aria-hidden="true" />;
    case 'radar':
      return <Radar className={iconClass} aria-hidden="true" />;
    case 'network':
      return <Network className={iconClass} aria-hidden="true" />;
    case 'globe':
      return <Globe className={iconClass} aria-hidden="true" />;
    case 'palette':
      return <Palette className={iconClass} aria-hidden="true" />;
    case 'atom':
      return <Atom className={iconClass} aria-hidden="true" />;
    case 'server':
      return <Server className={iconClass} aria-hidden="true" />;
    case 'git':
      return <GitBranch className={iconClass} aria-hidden="true" />;
    case 'cloud':
      return <Cloud className={iconClass} aria-hidden="true" />;
    case 'container':
      return <Box className={iconClass} aria-hidden="true" />;
  }
}

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('All');

  const filteredSkills =
    selectedCategory === 'All'
      ? skillsData
      : skillsData.filter((skill) => skill.category === selectedCategory);

  return (
    <section
      id="skills"
      className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="TECHNICAL CAPABILITIES"
          title="Core Stack & Engineering Domains."
          subtitle="Technologies, frameworks, and foundational systems organized across four core engineering pillars."
        />

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mb-10 flex flex-wrap gap-2"
        >
          {skillCategories.map((category) => {
            const isSelected = selectedCategory === category;
            const count =
              category === 'All'
                ? skillsData.length
                : skillsData.filter((s) => s.category === category).length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`relative inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  isSelected
                    ? 'border-[var(--border-accent)] text-[var(--text-primary)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="skill-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[var(--badge-bg)]"
                  />
                )}
                <span>{category}</span>
                <span className="font-mono-tech text-[11px] text-[var(--accent-primary)]">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Technology Grid */}
        <motion.div
          key={selectedCategory}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {filteredSkills.map((skill, idx) => (
            <motion.article
              key={skill.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, delay: Math.min(idx * 0.025, 0.18) }}
              whileHover={{ y: -3 }}
              className="surface-panel surface-panel-interactive animated-border-card group flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--accent-primary)] transition-colors group-hover:border-[var(--border-accent)]">
                    {renderSkillIcon(skill.iconName)}
                  </span>
                  <span className="font-mono-tech text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                    {skill.category.split(' ')[0]}
                  </span>
                </div>

                <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                  {skill.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {skill.summary}
                </p>
              </div>

              <div className="mt-4 border-t border-[var(--border-subtle)] pt-3">
                <span className="font-mono-tech text-[10px] tracking-wide text-[var(--text-secondary)]">
                  {skill.category}
                </span>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
