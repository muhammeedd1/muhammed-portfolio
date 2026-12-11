import { GraduationCap } from 'lucide-react';
import { education } from '../data/education';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';

export function Education() {
  const rows = [
    { k: 'Faculty', v: education.faculty },
    ...(education.university ? [{ k: 'University', v: education.university }] : []),
    { k: 'Department', v: education.department },
    { k: 'Expected graduation', v: education.expectedGraduation },
  ];
  return (
    <section id="education" className="border-t border-line bg-ink-2 py-24 sm:py-32" aria-labelledby="education-title">
      <div className="container-page">
        <SectionHeader id="education-title" index="04" label="Education" title="Studying Artificial Intelligence." />
        <Reveal>
          <div className="card grid overflow-hidden lg:grid-cols-[1.1fr_1fr]">
            <div className="relative p-7 sm:p-10">
              <div
                className="absolute inset-0 bg-[radial-gradient(70%_80%_at_0%_0%,rgba(140,180,255,0.08),transparent_70%)]"
                aria-hidden="true"
              />
              <div className="relative">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-white/[0.03]">
                    <GraduationCap className="h-5 w-5 text-accent" />
                  </span>
                  <span className="chip">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                    {education.status}
                  </span>
                </div>
                <h3 className="mt-7 text-2xl font-medium tracking-tight text-fg sm:text-3xl">{education.department}</h3>
                <p className="mt-1 text-fg-muted">
                  {education.faculty}
                  {education.university ? `, ${education.university}` : ''}
                </p>
                <p className="mt-6 max-w-lg leading-relaxed text-pretty text-fg-muted">{education.summary}</p>
              </div>
            </div>
            <dl className="divide-y divide-line border-t border-line lg:border-t-0 lg:border-l">
              {rows.map((r) => (
                <div key={r.k} className="flex items-baseline justify-between gap-6 px-7 py-5 sm:px-10">
                  <dt className="eyebrow">{r.k}</dt>
                  <dd className="text-right text-fg">{r.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
