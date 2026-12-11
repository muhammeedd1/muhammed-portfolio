import type { ProjectStatus } from '../data/types';

const styles: Record<ProjectStatus, { dot: string; text: string }> = {
  Completed: { dot: 'bg-ok', text: 'text-ok' },
  Prototype: { dot: 'bg-warn', text: 'text-warn' },
  'In progress': { dot: 'bg-accent', text: 'text-accent' },
  Archived: { dot: 'bg-fg-faint', text: 'text-fg-faint' },
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const s = styles[status];
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-ink/70 px-2.5 py-1 font-mono text-[0.68rem] tracking-[0.1em] uppercase backdrop-blur">
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} aria-hidden="true" />
      <span className={s.text}>{status}</span>
    </span>
  );
}
