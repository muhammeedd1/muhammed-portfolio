import { BookOpen, Compass, Hammer, Wrench } from 'lucide-react';
import type { ComponentType } from 'react';
import { skillGroups } from '../data/skills';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';

const meta: Record<string, { icon: ComponentType<{ className?: string }>; tone: string }> = {
  practical: { icon: Hammer, tone: 'text-accent' },
  academic: { icon: BookOpen, tone: 'text-accent-2' },
  training: { icon: Wrench, tone: 'text-accent-3' },
  learning: { icon: Compass, tone: 'text-warn' },
};

export function Skills() {
  return (
    <section id="skills" className="border-y border-line bg-ink-2 py-24 sm:py-32" aria-labelledby="skills-title">
      <div className="container-page">
        <SectionHeader
          id="skills-title"
          index="02"
          label="Technical skills"
          title="What I've used, studied and am still learning."
          intro="Grouped by how I know each one — no percentages, no made-up ratings. If it's under Practical Experience, you can find it in my public code."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {skillGroups.map((g, i) => {
            const m = meta[g.id] ?? meta.practical;
            const Icon = m.icon;
            return (
              <Reveal key={g.id} delay={i * 0.06} className="h-full">
                <div className="card h-full p-6 hover:border-line-strong sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-medium tracking-tight text-fg">{g.title}</h3>
                      <p className="mt-1.5 text-sm text-fg-muted">{g.description}</p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-white/[0.03]">
                      <Icon className={`h-[18px] w-[18px] ${m.tone}`} />
                    </span>
                  </div>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <li key={s} className={`chip ${g.id === 'learning' ? 'border-dashed' : ''}`}>
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
