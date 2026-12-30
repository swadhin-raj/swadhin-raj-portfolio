import { portfolioData, type PlaceholderDialogInfo } from '../data/portfolio';
import { ProjectCard } from './ProjectCard';
import { SectionHeader } from './SectionHeader';

interface ProjectsProps {
  onOpenPlaceholder: (info: PlaceholderDialogInfo) => void;
}

export function Projects({ onOpenPlaceholder }: ProjectsProps) {
  return (
    <section id="projects" className="scroll-mt-20 border-b border-white/8 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured Work"
          title="Projects & Editable Blueprints"
          description="Showcasing verified live work alongside clearly labeled editable placeholder cards ready for upcoming repository links and deployments."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {portfolioData.projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onOpenPlaceholder={onOpenPlaceholder}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
