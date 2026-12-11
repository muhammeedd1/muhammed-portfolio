import { exploring } from '../data/skills';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';

export function Exploring() {
  return (
    <section id="exploring" className="border-y border-line bg-ink-2 py-24 sm:py-32" aria-labelledby="exploring-title">
      <div className="container-page">
        <SectionHeader
          id="exploring-title"
          index="06"
          label="Currently exploring"
          title={
            <>
              Where I'm heading <span className="serif-accent">next.</span>
            </>
          }
          intro="These are learning goals and work in progress — not skills I'm claiming yet."
        />
        <ul className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {exploring.map((e, i) => (
            <Reveal as="li" key={e.title} delay={(i % 4) * 0.05} className="bg-ink-2">
              <div className="group h-full bg-panel/40 p-6 transition-colors duration-300 hover:bg-panel">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.7rem] text-fg-faint">{String(i + 1).padStart(2, '0')}</span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[0.64rem] tracking-[0.12em] text-warn/90 uppercase">
                    <span className="h-1 w-1 rounded-full bg-warn" aria-hidden="true" />
                    Learning
                  </span>
                </div>
                <h3 className="mt-6 font-medium tracking-tight text-fg">{e.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{e.detail}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
