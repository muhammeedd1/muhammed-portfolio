import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../data/types';
import { ProjectVisual } from './ProjectVisual';
import { StatusBadge } from './StatusBadge';
import { GitHubIcon } from './icons';

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="card group flex h-full flex-col overflow-hidden hover:border-line-strong hover:bg-panel-2">
      <Link
        to={`/projects/${project.slug}`}
        className="relative block aspect-[5/3] border-b border-line bg-ink-2"
        aria-label={`Read the ${project.title} case study`}
        tabIndex={-1}
      >
        <ProjectVisual
          visual={project.visual}
          className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.03]"
        />
        <div className="absolute top-4 left-4">
          <StatusBadge status={project.status} />
        </div>
        <span className="absolute top-4 right-4 font-mono text-[0.68rem] tracking-[0.12em] text-fg-faint">
          {String(index + 1).padStart(2, '0')}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="text-xl font-medium tracking-tight text-fg">
          <Link to={`/projects/${project.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {project.title}
          </Link>
        </h3>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-pretty text-fg-muted">{project.tagline}</p>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.tags.slice(0, 5).map((t) => (
            <li key={t} className="chip text-[0.74rem]">
              {t}
            </li>
          ))}
          {project.tags.length > 5 && <li className="chip text-[0.74rem] text-fg-faint">+{project.tags.length - 5}</li>}
        </ul>

        <div className="relative z-10 mt-auto flex items-center gap-2 pt-7">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-fg px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-white"
          >
            View project
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm text-fg-muted transition-colors hover:border-white/25 hover:text-fg"
            aria-label={`${project.title} on GitHub (opens in a new tab)`}
          >
            <GitHubIcon className="h-4 w-4" />
            GitHub
          </a>
        </div>
      </div>
    </article>
  );
}
