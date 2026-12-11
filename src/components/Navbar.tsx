import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { profile, socials } from '../data/profile';
import { GitHubIcon, LinkedInIcon } from './icons';

const links = [
  { href: '/#about', label: 'About' },
  { href: '/#skills', label: 'Skills' },
  { href: '/#projects', label: 'Projects' },
  { href: '/#training', label: 'Training' },
  { href: '/#services', label: 'Services' },
  { href: '/#contact', label: 'Contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // close the mobile menu on navigation
  useEffect(() => setOpen(false), [location.pathname, location.hash]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        open
          ? 'border-b border-line bg-ink'
          : scrolled
            ? 'border-b border-line bg-ink/75 backdrop-blur-xl'
            : 'border-b border-transparent'
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-sm focus:text-ink"
      >
        Skip to content
      </a>
      <nav className="container-page flex h-16 items-center justify-between" aria-label="Primary">
        <Link to="/" className="group flex items-center gap-3" aria-label={`${profile.name} — home`}>
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-line-strong bg-panel font-serif text-[15px] italic text-fg transition-colors group-hover:border-accent/50">
            {profile.initials}
          </span>
          <span className="hidden text-sm font-medium tracking-tight text-fg sm:inline">{profile.name}</span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                to={l.href}
                className="rounded-full px-3 py-1.5 text-sm text-fg-muted transition-colors hover:bg-white/[0.04] hover:text-fg"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1">
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full p-2 text-fg-muted transition-colors hover:text-fg"
            aria-label="GitHub profile (opens in a new tab)"
          >
            <GitHubIcon className="h-[18px] w-[18px]" />
          </a>
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full p-2 text-fg-muted transition-colors hover:text-fg"
            aria-label="LinkedIn profile (opens in a new tab)"
          >
            <LinkedInIcon className="h-[17px] w-[17px]" />
          </a>
          <button
            type="button"
            className="ml-1 rounded-full p-2 text-fg-muted hover:text-fg lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="container-page h-[calc(100dvh-4rem)] pt-4 pb-10 lg:hidden">
          <ul className="flex flex-col">
            {links.map((l, i) => (
              <li key={l.href} className="border-b border-line">
                <Link to={l.href} className="flex items-baseline gap-4 py-4 text-2xl tracking-tight text-fg">
                  <span className="font-mono text-xs text-fg-faint">{String(i + 1).padStart(2, '0')}</span>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
