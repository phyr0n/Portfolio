import { Link } from 'react-router-dom';

import { paths } from '@/config/paths';
import type { Project } from '@/features/projects/types/project';
import formatPeriod from '@/features/projects/utils/format-period';
import { ProjectMarquee } from './project-marquee';
import ProjectStatusBadge from './ProjectStatusBadge';

type ProjectCardProps = {
  project: Project;
  className?: string;
};

export default function ProjectCard({ project, className = '' }: ProjectCardProps) {
  return (
    <Link
      to={paths.projectDetail.getHref(project.id)}
      className={`group flex w-[300px] shrink-0 snap-start flex-col border border-border transition-colors duration-150 hover:border-text sm:w-[340px] ${className}`}
    >
      <ProjectMarquee marquee={project.marquee} title={project.title} className="aspect-video" />

      <div className="flex flex-1 flex-col p-5">
        <p className="label-mono">
          {project.company}
        </p>

        <h3 className="mt-2 font-display text-xl font-semibold text-text">
          {project.title}
        </h3>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-text-muted">
          {project.summary}
        </p>

        <div className="mt-5 flex items-end justify-between gap-3">
          <div className="flex min-w-0 flex-col gap-0.5 text-xs text-text-muted">
            <span>{project.role}</span>
            {project.period && <span>{formatPeriod(project.period, 'short')}</span>}
          </div>
          <ProjectStatusBadge status={project.status} className="shrink-0" />
        </div>
      </div>
    </Link>
  );
}
