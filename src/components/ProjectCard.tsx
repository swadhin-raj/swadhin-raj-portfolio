import { motion } from 'framer-motion';
import { BarChart3, Cpu, ExternalLink, Layers, Sparkles } from 'lucide-react';
import type { PlaceholderDialogInfo, ProjectItem } from '../data/portfolio';
import { GitHubIcon } from './BrandIcons';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onOpenPlaceholder: (info: PlaceholderDialogInfo) => void;
}

function ProjectPreviewVisual({ kind, isPlaceholder }: { kind: ProjectItem['previewKind']; isPlaceholder: boolean }) {
  if (kind === 'analytics') {
    return (
      <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#08090D] p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#8B5CF6]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#38BDF8]" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          </div>
          <span className="flex items-center gap-1 rounded-md border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2 py-0.5 font-mono text-[10px] text-[#38BDF8]">
            <BarChart3 className="h-3 w-3" /> EduPredict UI
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 pt-3">
          {[58, 76, 92].map((heightPct, idx) => (
            <div key={heightPct} className="flex flex-col justify-end rounded-lg border border-white/6 bg-[#11131A] p-2">
              <div className="mb-1.5 flex items-end gap-1" style={{ height: '48px' }}>
                <div
                  className="w-full rounded-sm bg-gradient-to-t from-[#8B5CF6] to-[#38BDF8]"
                  style={{ height: `${heightPct}%`, opacity: 0.72 + idx * 0.1 }}
                />
              </div>
              <span className="font-mono text-[9px] text-[#A1A1AA]">Factor {idx + 1}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (kind === 'neural') {
    return (
      <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-xl border border-dashed border-white/15 bg-[#08090D] p-4">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 font-mono text-[10px] text-[#8B5CF6]">
            <Cpu className="h-3.5 w-3.5" /> ML Pipeline Template
          </span>
          {isPlaceholder ? (
            <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[10px] text-[#A1A1AA]">
              Preview Slot
            </span>
          ) : null}
        </div>
        <div className="my-auto flex items-center justify-center gap-4">
          <div className="flex flex-col gap-2">
            <span className="h-3 w-3 rounded-full border border-[#8B5CF6] bg-[#8B5CF6]/25" />
            <span className="h-3 w-3 rounded-full border border-[#8B5CF6] bg-[#8B5CF6]/25" />
          </div>
          <div className="h-px w-10 bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8]" />
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#38BDF8]/40 bg-[#38BDF8]/10 text-[#38BDF8]">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="h-px w-10 bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6]" />
          <div className="rounded-lg border border-white/10 bg-[#11131A] px-2.5 py-1.5 font-mono text-[10px] text-[#A1A1AA]">
            Output
          </div>
        </div>
        <p className="font-mono text-[10px] text-[#A1A1AA]">Replace with model demo screenshot</p>
      </div>
    );
  }

  return (
    <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-xl border border-dashed border-white/15 bg-[#08090D] p-4">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 font-mono text-[10px] text-[#38BDF8]">
          <Layers className="h-3.5 w-3.5" /> Full-Stack Blueprint
        </span>
        {isPlaceholder ? (
          <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[10px] text-[#A1A1AA]">
            Preview Slot
          </span>
        ) : null}
      </div>
      <div className="my-auto grid grid-cols-12 gap-2">
        <div className="col-span-4 space-y-1.5 rounded-lg border border-white/8 bg-[#11131A] p-2">
          <div className="h-2 w-3/4 rounded bg-[#8B5CF6]/50" />
          <div className="h-1.5 w-full rounded bg-white/10" />
          <div className="h-1.5 w-2/3 rounded bg-white/10" />
        </div>
        <div className="col-span-8 space-y-2 rounded-lg border border-white/8 bg-[#11131A] p-2.5">
          <div className="flex items-center justify-between">
            <div className="h-2 w-1/3 rounded bg-[#38BDF8]/60" />
            <div className="h-2 w-8 rounded bg-white/10" />
          </div>
          <div className="h-8 rounded border border-white/6 bg-[#08090D]" />
        </div>
      </div>
      <p className="font-mono text-[10px] text-[#A1A1AA]">Replace with application screenshot</p>
    </div>
  );
}

export function ProjectCard({ project, index, onOpenPlaceholder }: ProjectCardProps) {
  const triggerPlaceholder = (kind: 'GitHub Repository' | 'Live Demo') => {
    onOpenPlaceholder({
      title: `${project.title} — ${kind}`,
      message:
        'This card is an editable placeholder until Swadhin Raj adds verified project details, repository link, and deployment URL.',
      configHint: `shared/portfolioData.json -> projects[${index}]`,
    });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={{ y: -4 }}
      className="surface-card surface-card-hover flex h-full flex-col rounded-2xl p-5"
    >
      <ProjectPreviewVisual kind={project.previewKind} isPlaceholder={project.isPlaceholder} />

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">
          {project.category}
        </span>
        {project.isPlaceholder ? (
          <span className="rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#C4B5FD]">
            Editable Placeholder
          </span>
        ) : (
          <span className="rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-300">
            Verified Build
          </span>
        )}
      </div>

      <h3 className="mt-2.5 text-xl font-bold text-white">{project.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">{project.description}</p>

      <ul className="mt-4 space-y-1.5 text-xs text-[#A1A1AA]">
        {project.highlights.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B5CF6]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/8 pt-4">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-white/10 bg-[#08090D] px-2.5 py-1 font-mono text-[11px] text-white"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-auto grid grid-cols-2 gap-3 pt-5">
        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/12 bg-[#08090D] px-3 py-2.5 text-xs font-semibold text-white transition hover:border-[#8B5CF6]/60 hover:bg-[#8B5CF6]/15"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            <span>GitHub Repo</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={() => triggerPlaceholder('GitHub Repository')}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-dashed border-white/15 bg-[#08090D] px-3 py-2.5 text-xs font-semibold text-[#A1A1AA] transition hover:border-[#8B5CF6]/50 hover:text-white"
          >
            <GitHubIcon className="h-3.5 w-3.5 text-[#8B5CF6]" />
            <span>Repo Slot</span>
          </button>
        )}

        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] px-3 py-2.5 text-xs font-semibold text-white transition hover:brightness-110"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>Live Demo</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={() => triggerPlaceholder('Live Demo')}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-dashed border-[#38BDF8]/35 bg-[#38BDF8]/10 px-3 py-2.5 text-xs font-semibold text-[#38BDF8] transition hover:bg-[#38BDF8]/20"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>Demo Slot</span>
          </button>
        )}
      </div>
    </motion.article>
  );
}
