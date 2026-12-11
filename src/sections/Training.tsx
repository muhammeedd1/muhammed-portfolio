import { Award, ExternalLink, FileText, Cpu } from 'lucide-react';
import { certifications } from '../data/certifications';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';

export function Training() {
  return (
    <section id="training" className="py-24 sm:py-32" aria-labelledby="training-title">
      <div className="container-page">
        <SectionHeader
          id="training-title"
          index="05"
          label="Training & certifications"
          title="Structured learning alongside my degree."
          intro="Formal training that complements my university studies — machine learning foundations, an AI engineering bootcamp in progress, and the IoT systems AI often runs alongside."
        />
        <div className="grid gap-5 lg:grid-cols-2">
          {certifications.map((c, i) => {
            const Icon = c.kind === 'certificate' ? Award : Cpu;
            return (
              <Reveal key={c.title} delay={i * 0.08} className="h-full">
                <article className="card flex h-full flex-col p-7 hover:border-line-strong sm:p-9">
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-line bg-[linear-gradient(135deg,rgba(140,180,255,0.12),rgba(169,155,255,0.06))]">
                      <Icon className="h-5 w-5 text-accent" />
                    </span>
                    <span className="eyebrow pt-1">{c.kind === 'certificate' ? 'Certificate' : 'Training program'}</span>
                  </div>
                  <h3 className="mt-7 text-xl font-medium tracking-tight text-fg sm:text-2xl">{c.title}</h3>
                  <p className="mt-1.5 text-sm text-accent">
                    {c.issuer}
                    {c.date && <span className="text-fg-faint"> · {c.date}</span>}
                  </p>
                  <p className="mt-5 leading-relaxed text-pretty text-fg-muted">{c.description}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {c.topics.map((t) => (
                      <li key={t} className="chip text-[0.76rem]">
                        {t}
                      </li>
                    ))}
                  </ul>
                  {(c.credentialUrl || c.file) && (
                    <div className="mt-auto flex flex-wrap gap-3 pt-8">
                      {c.credentialUrl && (
                        <a
                          href={c.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm text-fg transition-colors hover:border-white/25"
                        >
                          {c.linkLabel ?? 'View credential'} <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {c.file && (
                        <a
                          href={c.file}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm text-fg transition-colors hover:border-white/25"
                        >
                          View certificate <FileText className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
