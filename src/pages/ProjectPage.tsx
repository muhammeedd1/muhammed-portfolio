import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink, Info } from 'lucide-react';
import { getProject, projects } from '../data/projects';
import { ProjectVisual } from '../components/ProjectVisual';
import { StatusBadge } from '../components/StatusBadge';
import { Reveal } from '../components/Reveal';
import { ButtonLink } from '../components/Button';
import { GitHubIcon } from '../components/icons';
import { useDocumentMeta } from '../lib/useDocumentMeta';

export default function ProjectPage() {
  const { slug = '' } = useParams();
  const project = getProject(slug);
  useDocumentMeta(project?.title, project?.description, `/projects/${slug}`);

  if (!project) return <Navigate to="/404" replace />;

  const idx = projects.indexOf(project);
  const next = projects[(idx + 1) % projects.length];

  return (
    <article className="pt-28 sm:pt-32">
      {/* Header */}
      <header className="relative isolate">
        <div className="bg-hero-glow absolute inset-x-0 -top-28 bottom-0 -z-10 sm:-top-32" aria-hidden="true" />
        <div className="container-page">
          <Link to="/#projects" className="inline-flex items-center gap-2 text-sm text-fg-muted transition-colors hover:text-fg">
            <ArrowLeft className="h-4 w-4" /> All projects
          </Link>

          <Reveal className="mt-10 max-w-3xl">
            <div className="flex flex-wrap items-center gap-3">
              <StatusBadge status={project.status} />
              <span className="eyebrow">Case study · {String(idx + 1).padStart(2, '0')}</span>
            </div>
            <h1 className="mt-6 text-4xl leading-[1.05] font-medium tracking-[-0.03em] text-balance text-fg sm:text-6xl">
              {project.title}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-pretty text-fg-muted sm:text-xl">{project.description}</p>
            {project.statusNote && (
              <p className="mt-6 flex items-start gap-2.5 rounded-xl border border-line bg-white/[0.02] px-4 py-3 text-sm text-fg-muted">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{project.statusNote}</span>
              </p>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={project.githubUrl} external variant="primary">
                <GitHubIcon className="h-4 w-4" />
                View on GitHub
              </ButtonLink>
              {project.liveUrl && (
                <ButtonLink href={project.liveUrl} external>
                  Live demo <ExternalLink className="h-4 w-4" />
                </ButtonLink>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="mt-14">
            <figure className="card overflow-hidden">
              <ProjectVisual visual={project.visual} className="aspect-[16/9] w-full bg-ink-2 sm:aspect-[2.4/1]" />
              <figcaption className="border-t border-line px-5 py-3 text-xs text-fg-faint">
                Illustration of the data flow — not a screenshot.
              </figcaption>
            </figure>
          </Reveal>

          {/* Key facts */}
          <Reveal delay={0.05}>
            <dl className="mt-5 grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
              {project.facts.map((f) => (
                <div key={f.label} className="bg-panel p-5 sm:p-6">
                  <dt className="eyebrow">{f.label}</dt>
                  <dd className="mt-2 text-lg font-medium tracking-tight text-fg">{f.value}</dd>
                  {f.note && <dd className="mt-1 text-xs leading-relaxed text-fg-faint">{f.note}</dd>}
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </header>

      {/* Body */}
      <div className="container-page grid gap-14 py-20 lg:grid-cols-[1fr_18rem] lg:gap-20 sm:py-24">
        <div className="min-w-0 space-y-16">
          <Reveal as="section">
            <h2 className="eyebrow mb-4">The problem</h2>
            <p className="text-lg leading-relaxed text-pretty text-fg sm:text-xl">{project.problem}</p>
          </Reveal>

          <section>
            <h2 className="eyebrow mb-6">Technical approach</h2>
            <ol className="space-y-10">
              {project.approach.map((s, i) => (
                <Reveal as="li" key={s.heading} className="grid gap-3 sm:grid-cols-[3rem_1fr]">
                  <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="text-lg font-medium tracking-tight text-fg">{s.heading}</h3>
                    {s.body?.map((p, j) => (
                      <p key={j} className="mt-2 leading-relaxed text-pretty text-fg-muted">
                        {p}
                      </p>
                    ))}
                    {s.bullets && (
                      <ul className="mt-3 list-disc space-y-1 pl-5 text-fg-muted">
                        {s.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </Reveal>
              ))}
            </ol>
          </section>

          <Reveal as="section">
            <h2 className="eyebrow mb-6">Architecture</h2>
            <ol className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {project.architecture.steps.map((s, i) => (
                <li key={s.title} className="card relative p-5">
                  <span className="font-mono text-[0.7rem] text-fg-faint">STEP {i + 1}</span>
                  <p className="mt-3 font-medium tracking-tight text-fg">{s.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{s.detail}</p>
                  {i < project.architecture.steps.length - 1 && (
                    <ArrowRight
                      className="absolute top-1/2 -right-3 z-10 hidden h-5 w-5 -translate-y-1/2 rounded-full border border-line bg-ink p-0.5 text-fg-faint xl:block"
                      aria-hidden="true"
                    />
                  )}
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm text-fg-faint">{project.architecture.caption}</p>
          </Reveal>

          <Reveal as="section">
            <h2 className="eyebrow mb-6">Implemented features</h2>
            <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {project.features.map((f) => (
                <li key={f} className="flex gap-3 text-fg-muted">
                  <span className="mt-2.5 h-1 w-3 shrink-0 rounded-full bg-accent/70" aria-hidden="true" />
                  <span className="leading-relaxed">{f}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal as="section">
            <h2 className="eyebrow mb-6">Limitations & honest notes</h2>
            <ul className="space-y-3 rounded-[var(--radius-card)] border border-dashed border-line-strong p-6">
              {project.limitations.map((l) => (
                <li key={l} className="flex gap-3 text-sm leading-relaxed text-fg-muted">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-warn" aria-hidden="true" />
                  {l}
                </li>
              ))}
            </ul>
          </Reveal>

          {project.screenshots && project.screenshots.length > 0 && (
            <section>
              <h2 className="eyebrow mb-6">Screenshots</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {project.screenshots.map((s) => (
                  <img key={s.src} src={s.src} alt={s.alt} loading="lazy" className="w-full rounded-xl border border-line" />
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Sidebar */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="card p-6">
            <h2 className="eyebrow mb-4">Technologies</h2>
            <ul className="flex flex-wrap gap-2">
              {project.tags.map((t) => (
                <li key={t} className="chip">
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-6 border-t border-line pt-5">
              <h2 className="eyebrow mb-2">Status</h2>
              <StatusBadge status={project.status} />
            </div>
            <div className="mt-6 border-t border-line pt-5">
              <h2 className="eyebrow mb-3">Source</h2>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm break-all text-fg transition-colors hover:text-accent"
              >
                <GitHubIcon className="h-4 w-4 shrink-0" />
                {project.githubUrl.replace('https://github.com/', '')}
              </a>
            </div>
          </div>
        </aside>
      </div>

      {/* Next project */}
      <nav className="border-t border-line" aria-label="Next project">
        <Link
          to={`/projects/${next.slug}`}
          className="group container-page flex items-center justify-between gap-6 py-12 sm:py-16"
        >
          <div>
            <p className="eyebrow">Next case study</p>
            <p className="mt-3 text-2xl font-medium tracking-tight text-fg transition-colors group-hover:text-accent sm:text-4xl">
              {next.title}
            </p>
          </div>
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line-strong transition-all duration-300 group-hover:border-accent/50 group-hover:bg-white/[0.04]">
            <ArrowRight className="h-5 w-5 text-fg transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>
        </Link>
      </nav>
    </article>
  );
}
