import { motion, useMotionValue, useSpring } from 'framer-motion';
import {
  ArrowUpRight,
  BookOpen,
  ExternalLink,
  GraduationCap,
  SlidersHorizontal,
  Users,
} from 'lucide-react';
import { useState, type MouseEvent } from 'react';
import { useReducedMotionPreference } from '../hooks/useReducedMotion';
import type { ProjectItem } from '../types/portfolio';
import { GitHubIcon } from './BrandIcons';

interface ProjectCardProps {
  project: ProjectItem;
  onOpenCaseStudy: (project: ProjectItem) => void;
}

function EduPredictInteractivePreview() {
  const [prevMarks, setPrevMarks] = useState(78);
  const [attendance, setAttendance] = useState(86);
  const [hours, setHours] = useState(14);

  const readiness = Math.min(
    98,
    Math.max(35, prevMarks * 0.42 + attendance * 0.36 + (Math.min(hours, 30) / 30) * 22)
  );
  const tier =
    readiness >= 90
      ? 'Excellent'
      : readiness >= 80
        ? 'Good'
        : readiness >= 70
          ? 'Average'
          : 'Needs Improvement';
  const risk =
    readiness >= 80 ? 'LOW RISK · ON TRACK' : readiness >= 65 ? 'MEDIUM RISK · MONITOR' : 'HIGH RISK';

  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
      <div className="mb-3 flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2.5">
        <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-medium text-[var(--accent-primary)]">
          <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
          EDUPREDICT AI // INTERACTIVE PREVIEW
        </span>
        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--text-secondary)]">
          Live UI Model
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
        <div className="space-y-2.5 sm:col-span-7">
          <div>
            <div className="mb-1 flex justify-between text-[11px] font-medium text-[var(--text-secondary)]">
              <span>Previous Marks</span>
              <span className="font-mono-tech text-[var(--text-primary)]">{prevMarks}%</span>
            </div>
            <input
              type="range"
              min={40}
              max={98}
              value={prevMarks}
              aria-label="Sample previous marks percentage"
              onChange={(e) => setPrevMarks(Number(e.target.value))}
              className="w-full accent-[var(--accent-primary)]"
            />
          </div>

          <div>
            <div className="mb-1 flex justify-between text-[11px] font-medium text-[var(--text-secondary)]">
              <span>Attendance Rate</span>
              <span className="font-mono-tech text-[var(--text-primary)]">{attendance}%</span>
            </div>
            <input
              type="range"
              min={45}
              max={100}
              value={attendance}
              aria-label="Sample attendance percentage"
              onChange={(e) => setAttendance(Number(e.target.value))}
              className="w-full accent-[var(--accent-primary)]"
            />
          </div>

          <div>
            <div className="mb-1 flex justify-between text-[11px] font-medium text-[var(--text-secondary)]">
              <span>Weekly Study Time</span>
              <span className="font-mono-tech text-[var(--text-primary)]">{hours} hrs</span>
            </div>
            <input
              type="range"
              min={2}
              max={30}
              value={hours}
              aria-label="Sample weekly study hours"
              onChange={(e) => setHours(Number(e.target.value))}
              className="w-full accent-[var(--accent-primary)]"
            />
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5 text-center sm:col-span-5">
          <div className="font-mono-tech text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
            Sample Estimate
          </div>
          <div className="my-1 font-display text-3xl font-bold text-[var(--accent-primary)]">
            {readiness.toFixed(1)}%
          </div>
          <div className="text-xs font-semibold text-[var(--text-primary)]">{tier}</div>
          <div className="mt-2 rounded-full border border-[var(--border-accent)] bg-[var(--badge-bg)] px-2 py-1 font-mono-tech text-[10px] font-medium text-[var(--badge-text)]">
            {risk}
          </div>
        </div>
      </div>
    </div>
  );
}

function VisionXInteractivePreview({ project }: { project: ProjectItem }) {
  const roles = project.visionXRoles ?? [];
  const [activeIndex, setActiveIndex] = useState(0);
  const currentRole = roles[activeIndex];

  if (!currentRole) return null;

  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2.5">
        <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-medium text-[var(--accent-violet)]">
          <Users className="h-3.5 w-3.5" aria-hidden="true" />
          VISIONX // TRI-ROLE PLATFORM PREVIEW
        </span>
        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--text-secondary)]">
          Classes 4–8 Focus
        </span>
      </div>

      <div role="tablist" aria-label="VisionX user perspectives" className="mb-3 flex flex-wrap gap-1.5">
        {roles.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.role}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(idx)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                isActive
                  ? 'border-[var(--border-accent)] bg-[var(--badge-bg)] text-[var(--text-primary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <GraduationCap className="h-3 w-3 text-[var(--accent-primary)]" aria-hidden="true" />
              {item.role}
            </button>
          );
        })}
      </div>

      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5">
        <div className="text-xs font-bold text-[var(--text-primary)]">{currentRole.headline}</div>
        <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
          {currentRole.summary}
        </p>
        <ul className="mt-2.5 space-y-1">
          {currentRole.capabilities.map((cap) => (
            <li
              key={cap}
              className="flex items-start gap-2 text-[11px] leading-snug text-[var(--text-secondary)]"
            >
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
              <span>{cap}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function ProjectCard({ project, onOpenCaseStudy }: ProjectCardProps) {
  const reducedMotion = useReducedMotionPreference();

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const smoothRotateX = useSpring(rotateX, { stiffness: 180, damping: 20 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 180, damping: 20 });

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (reducedMotion || window.innerWidth < 1024) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const xPct = (event.clientX - rect.left) / rect.width - 0.5;
    const yPct = (event.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(xPct * 6);
    rotateX.set(-yPct * 6);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        reducedMotion
          ? undefined
          : {
              transformPerspective: 1100,
              rotateX: smoothRotateX,
              rotateY: smoothRotateY,
            }
      }
      className="surface-panel surface-panel-interactive animated-border-card flex flex-col justify-between rounded-3xl p-6 sm:p-7"
    >
      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono-tech text-xs font-semibold text-[var(--accent-primary)]">
            PROJECT {project.number}
          </span>
          <span className="tech-pill rounded-full px-3 py-1 font-mono-tech text-[11px] font-medium">
            {project.category}
          </span>
        </div>

        <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
          {project.title}
        </h3>
        <p className="mt-1 font-mono-tech text-xs text-[var(--text-secondary)]">
          {project.subtitle}
        </p>

        <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          {project.description}
        </p>

        {project.coreConcept && (
          <div className="mt-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-xs text-[var(--text-secondary)]">
            <span className="font-semibold text-[var(--text-primary)]">Core Concept: </span>
            {project.coreConcept}
          </div>
        )}

        <div className="mt-5">
          {project.previewType === 'edupredict' ? (
            <EduPredictInteractivePreview />
          ) : (
            <VisionXInteractivePreview project={project} />
          )}
        </div>

        <ul className="mt-5 space-y-2">
          {project.keyHighlights.map((highlight) => (
            <li
              key={highlight}
              className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm"
            >
              <span
                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
                aria-hidden="true"
              />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        {project.verifiedStack.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.verifiedStack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--text-primary)]"
              >
                {tech}
              </span>
            ))}
            {project.conceptualStack?.map((tech) => (
              <span
                key={tech}
                title="ML architecture stack outlined in EduPredict AI"
                className="rounded-lg border border-dashed border-[var(--border-subtle)] bg-transparent px-2.5 py-1 font-mono-tech text-[11px] text-[var(--text-secondary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-5">
        <button
          type="button"
          onClick={() => onOpenCaseStudy(project)}
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-xs font-semibold text-slate-950 transition-transform hover:-translate-y-0.5 sm:text-sm"
        >
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          View Case Study
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-accent)] bg-[var(--badge-bg)] px-4 py-2.5 text-xs font-semibold text-[var(--badge-text)] transition-colors hover:border-[var(--accent-primary)] sm:text-sm"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            Live Demo
          </a>
        )}

        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-accent)] hover:text-[var(--text-primary)] sm:text-sm"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            GitHub Repo
          </a>
        )}
      </div>
    </motion.article>
  );
}
