import { profile } from '../data/profile';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';

export function About() {
  return (
    <section id="about" className="py-24 sm:py-32" aria-labelledby="about-title">
      <div className="container-page">
        <SectionHeader
          id="about-title"
          index="01"
          label="About"
          title={
            <>
              An AI student who learns by <span className="serif-accent">building things that run.</span>
            </>
          }
        />
        <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
          <div className="space-y-6">
            {profile.about.map((p, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <p className={`leading-relaxed text-pretty ${i === 0 ? 'text-lg text-fg sm:text-xl' : 'text-fg-muted'}`}>{p}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <dl className="card divide-y divide-line">
              {profile.quickFacts.map((f) => (
                <div key={f.label} className="flex flex-col gap-1 px-6 py-5">
                  <dt className="eyebrow">{f.label}</dt>
                  <dd className="text-fg">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
