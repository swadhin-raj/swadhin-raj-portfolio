import { lazy, Suspense, useState } from 'react';
import { projectsData } from '../data/projects';
import type { ProjectItem } from '../types/portfolio';
import { ProjectCard } from './ProjectCard';
import { SectionHeader } from './SectionHeader';

const ProjectCaseStudy = lazy(() =>
  import('./ProjectCaseStudy').then((m) => ({ default: m.ProjectCaseStudy }))
);

export function Projects() {
  const [activeCaseStudy, setActiveCaseStudy] = useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
      className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          eyebrow="APPLIED SYSTEMS & CASE STUDIES"
          title="Featured Engineering Projects."
          subtitle="Applied machine learning and education-technology projects presented with interactive previews and transparent architectural case studies."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {projectsData.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenCaseStudy={setActiveCaseStudy}
            />
          ))}
        </div>
      </div>

      <Suspense fallback={null}>
        <ProjectCaseStudy
          project={activeCaseStudy}
          onClose={() => setActiveCaseStudy(null)}
        />
      </Suspense>
    </section>
  );
}
