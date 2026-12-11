import type { CSSProperties } from 'react';
import { ArrowDown, ArrowRight, Download, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profile, socials } from '../data/profile';
import { education } from '../data/education';
import { ButtonLink } from '../components/Button';
import { ProfilePortrait } from '../components/ProfilePortrait';
import { GitHubIcon, LinkedInIcon } from '../components/icons';

export function Hero() {
  const meta = [
    { k: 'Studying', v: `${education.department} · ${education.expectedGraduation}` },
    { k: 'Focus', v: 'Machine Learning · Deep Learning' },
    { k: 'IoT training', v: '~230h · Samsung SIC' },
  ];

  return (
    <section
      className="bg-noise relative isolate overflow-hidden pt-28 pb-20 sm:pt-36 lg:min-h-[100svh] lg:pb-24"
      aria-labelledby="hero-title"
    >
      <div className="bg-hero-glow absolute inset-0 -z-10" aria-hidden="true" />
      <div className="bg-grid absolute inset-0 -z-10" aria-hidden="true" />

      <div className="container-page grid items-center gap-16 lg:grid-cols-[1.7fr_1fr] lg:gap-16">
        <div>
          <p className="enter chip mb-8 border-line-strong bg-white/[0.03]" style={{ '--enter-delay': '0s' } as CSSProperties}>
            <span className="h-1.5 w-1.5 rounded-full bg-ok" aria-hidden="true" />
            {profile.availability}
          </p>

          <h1 id="hero-title">
            <span
              className="enter block text-sm font-medium tracking-tight text-fg-muted sm:text-base"
              style={{ '--enter-delay': '0.05s' } as CSSProperties}
            >
              {profile.name} <span className="text-fg-faint">—</span> {profile.title}
            </span>
            <span
              style={{ '--enter-delay': '0.12s' } as CSSProperties}
              className="enter mt-5 block text-[2.6rem] leading-[1.02] font-medium tracking-[-0.035em] text-balance text-fg sm:text-6xl lg:text-[3.9rem] xl:text-[4.1rem]"
            >
              {profile.headline} <span className="serif-accent text-[1.08em] tracking-[-0.01em]">{profile.headlineAccent}</span>
            </span>
          </h1>

          <p
            className="enter mt-8 max-w-xl text-base leading-relaxed text-pretty text-fg-muted sm:text-lg"
            style={{ '--enter-delay': '0.22s' } as CSSProperties}
          >
            {profile.intro}
          </p>

          <div className="enter mt-10 flex flex-wrap items-center gap-3" style={{ '--enter-delay': '0.3s' } as CSSProperties}>
            <ButtonLink href="/#contact" variant="primary">
              Get in touch
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </ButtonLink>
            <ButtonLink href={socials.github} external aria-label="GitHub profile (opens in a new tab)">
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </ButtonLink>
            <ButtonLink href={socials.linkedin} external aria-label="LinkedIn profile (opens in a new tab)">
              <LinkedInIcon className="h-4 w-4" />
              LinkedIn
            </ButtonLink>
            {profile.email && (
              <ButtonLink href={`mailto:${profile.email}`} aria-label={`Email ${profile.name}`}>
                <Mail className="h-4 w-4" />
                Email
              </ButtonLink>
            )}
            <ButtonLink href="/Muhammed_Hussien_CV.pdf" download aria-label="Download CV (PDF)">
              <Download className="h-4 w-4" />
              Download CV
            </ButtonLink>
          </div>

          <dl
            className="enter mt-14 grid max-w-xl grid-cols-1 gap-x-8 gap-y-5 border-t border-line pt-6 sm:grid-cols-3"
            style={{ '--enter-delay': '0.4s' } as CSSProperties}
          >
            {meta.map((m) => (
              <div key={m.k}>
                <dt className="eyebrow">{m.k}</dt>
                <dd className="mt-1.5 text-sm text-fg">{m.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="enter-scale mx-auto w-full max-w-[19rem] sm:max-w-sm lg:max-w-[23rem] lg:justify-self-end">
          <ProfilePortrait />
        </div>
      </div>

      <Link
        to="/#about"
        className="mx-auto mt-16 hidden w-fit flex-col items-center gap-3 text-fg-faint transition-colors hover:text-fg-muted lg:flex"
        aria-label="Scroll to About section"
      >
        <span className="eyebrow">Scroll</span>
        <span className="flex h-9 w-5 justify-center rounded-full border border-line-strong pt-2">
          <span className="animate-scroll-dot h-1.5 w-1 rounded-full bg-fg-muted" />
        </span>
        <ArrowDown className="sr-only" />
      </Link>
    </section>
  );
}
