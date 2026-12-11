/**
 * Shared content types. Every piece of text on the site comes from the files
 * in `src/data/`. Edit those files — you should never need to touch components
 * to update your portfolio.
 */

export type ProjectStatus = 'Completed' | 'Prototype' | 'In progress' | 'Archived';

export interface ProjectSection {
  heading: string;
  /** Paragraphs of text. */
  body?: string[];
  /** Optional bullet list rendered after the paragraphs. */
  bullets?: string[];
}

export interface ProjectFact {
  label: string;
  value: string;
  /** Optional short qualifier shown under the value (e.g. where it came from). */
  note?: string;
}

export interface Project {
  /** URL slug: /projects/<slug> */
  slug: string;
  title: string;
  /** One-line summary for cards. */
  tagline: string;
  /** 2–3 sentence description for cards and meta descriptions. */
  description: string;
  status: ProjectStatus;
  /** Short explanation shown next to the status badge. */
  statusNote?: string;
  /** Which illustration to render (see components/ProjectVisual.tsx). */
  visual: 'churn' | 'spam' | 'triage';
  tags: string[];
  githubUrl: string;
  /** Only set when a working public demo exists. Leave null otherwise. */
  liveUrl: string | null;
  /** Optional screenshots placed in /public/images/projects/. */
  screenshots?: { src: string; alt: string }[];
  /** Key facts verified from the repository. */
  facts: ProjectFact[];
  problem: string;
  approach: ProjectSection[];
  features: string[];
  architecture: { caption: string; steps: { title: string; detail: string }[] };
  limitations: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  /** e.g. "2025" or "March 2025". Null → hidden. */
  date: string | null;
  /** Public verification link. Null → hidden. */
  credentialUrl: string | null;
  /** Text for the credentialUrl button. Defaults to "View credential". */
  linkLabel?: string;
  /** Image or PDF placed in /public/certificates/. Null → hidden. */
  file: string | null;
  description: string;
  topics: string[];
  kind: 'certificate' | 'training';
}
