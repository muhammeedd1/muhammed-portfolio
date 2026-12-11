import { profile, socials } from '../data/profile';
import { GitHubIcon, LinkedInIcon } from './icons';
import { Mail } from 'lucide-react';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col gap-8 py-12 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-medium tracking-tight text-fg">{profile.name}</p>
          <p className="mt-1 text-sm text-fg-muted">{profile.title}</p>
          <p className="mt-6 text-xs text-fg-faint">
            © {year} {profile.name}. All rights reserved.
          </p>
        </div>
        <ul className="flex items-center gap-2" aria-label="Social links">
          <li>
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-line px-3.5 py-2 text-sm text-fg-muted transition-colors hover:border-line-strong hover:text-fg"
            >
              <GitHubIcon className="h-4 w-4" /> GitHub
            </a>
          </li>
          <li>
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-line px-3.5 py-2 text-sm text-fg-muted transition-colors hover:border-line-strong hover:text-fg"
            >
              <LinkedInIcon className="h-4 w-4" /> LinkedIn
            </a>
          </li>
          {profile.email && (
            <li>
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-2 rounded-full border border-line px-3.5 py-2 text-sm text-fg-muted transition-colors hover:border-line-strong hover:text-fg"
              >
                <Mail className="h-4 w-4" /> Email
              </a>
            </li>
          )}
        </ul>
      </div>
    </footer>
  );
}
