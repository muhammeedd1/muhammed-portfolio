import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface SectionHeaderProps {
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
}

export function SectionHeader({ index, label, title, intro, id }: SectionHeaderProps) {
  return (
    <Reveal className="mb-12 max-w-2xl sm:mb-16">
      <p className="eyebrow mb-5 flex items-center gap-3">
        <span className="text-accent">{index}</span>
        <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
        <span>{label}</span>
      </p>
      <h2 id={id} className="text-3xl font-medium tracking-tight text-balance text-fg sm:text-[2.6rem] sm:leading-[1.1]">
        {title}
      </h2>
      {intro && <p className="mt-5 text-base leading-relaxed text-pretty text-fg-muted sm:text-lg">{intro}</p>}
    </Reveal>
  );
}
