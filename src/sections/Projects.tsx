import { projects } from '../data/projects';
import { socials } from '../data/profile';
import { ProjectCard } from '../components/ProjectCard';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';
import { GitHubIcon } from '../components/icons';

export function Projects() {
  return (
    <section id="projects" className="py-24 sm:py-32" aria-labelledby="projects-title">
      <div className="container-page">
        <SectionHeader
          id="projects-title"
          index="03"
          label="Featured projects"
          title={
            <>
              Projects taken <span className="serif-accent">beyond the notebook.</span>
            </>
          }
          intro="Each case study is written from the repository itself — what's implemented, how it works, and where its limits are."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08} className="h-full">
              <ProjectCard project={p} index={i} />
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 flex justify-center">
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-fg-muted transition-colors hover:text-fg"
          >
            <GitHubIcon className="h-4 w-4" />
            See everything on GitHub
            <span aria-hidden="true">→</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
