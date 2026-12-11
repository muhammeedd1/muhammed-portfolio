import { ArrowUpRight, Download, Mail } from 'lucide-react';
import { ButtonLink } from '../components/Button';
import { profile, socials } from '../data/profile';
import { Reveal } from '../components/Reveal';
import { GitHubIcon, LinkedInIcon } from '../components/icons';

export function Contact() {
  const channels = [
    ...(profile.email
      ? [{ href: `mailto:${profile.email}`, label: 'Email', handle: profile.email, icon: Mail, external: false }]
      : []),
    { href: socials.linkedin, label: 'LinkedIn', handle: socials.linkedinHandle, icon: LinkedInIcon, external: true },
    { href: socials.github, label: 'GitHub', handle: `@${socials.githubHandle}`, icon: GitHubIcon, external: true },
  ];

  return (
    <section
      id="contact"
      className="bg-noise relative isolate overflow-hidden border-t border-line py-24 sm:py-36"
      aria-labelledby="contact-title"
    >
      <div
        className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_50%_100%,rgba(140,180,255,0.12),transparent_70%)]"
        aria-hidden="true"
      />
      <div className="container-page text-center">
        <Reveal>
          <p className="eyebrow mb-6">
            <span className="text-accent">08</span> &nbsp;·&nbsp; Contact
          </p>
          <h2
            id="contact-title"
            className="mx-auto max-w-3xl text-4xl font-medium tracking-[-0.03em] text-balance text-fg sm:text-6xl"
          >
            Let's build something <span className="serif-accent">useful</span> together.
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-relaxed text-pretty text-fg-muted sm:text-lg">
            Whether it's a freelance ML project, an internship, a junior role or a collaboration, I'd be glad to hear from you.
            {!profile.email && ' LinkedIn is the best way to reach me.'}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="mx-auto mt-12 grid max-w-3xl gap-3 sm:grid-cols-2 lg:auto-cols-fr lg:grid-flow-col">
            {channels.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="card group flex items-center gap-4 p-5 text-left hover:border-line-strong hover:bg-panel-2"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-white/[0.03]">
                    <c.icon className="h-[18px] w-[18px] text-fg" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium text-fg">{c.label}</span>
                    <span className="block truncate text-sm text-fg-muted">{c.handle}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-fg-faint transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg" />
                  {c.external && <span className="sr-only">(opens in a new tab)</span>}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex justify-center">
            <ButtonLink href="/Muhammed_Hussien_CV.pdf" download aria-label="Download CV (PDF)">
              <Download className="h-4 w-4" />
              Download CV
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
