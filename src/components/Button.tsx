import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';

type Variant = 'primary' | 'secondary' | 'ghost';

const base =
  'group inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium transition-all duration-300 ease-[cubic-bezier(.22,1,.36,1)] select-none whitespace-nowrap';

const variants: Record<Variant, string> = {
  primary:
    'bg-fg text-ink px-5 py-2.5 hover:bg-white shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_8px_24px_-8px_rgba(140,180,255,0.45)] hover:shadow-[0_0_0_1px_rgba(255,255,255,0.2),0_10px_30px_-8px_rgba(140,180,255,0.6)]',
  secondary: 'border border-line-strong bg-white/[0.03] px-5 py-2.5 text-fg hover:border-white/25 hover:bg-white/[0.07]',
  ghost: 'px-3 py-2 text-fg-muted hover:text-fg',
};

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: Variant;
  children: ReactNode;
  /** Opens in a new tab with safe rel attributes. */
  external?: boolean;
}

/** Anchor styled as a button. Internal paths ("/...") use the router. */
export function ButtonLink({ href, variant = 'secondary', external, className = '', children, ...rest }: ButtonLinkProps) {
  const cls = `${base} ${variants[variant]} ${className}`;
  // File downloads must bypass the router so the browser fetches the file.
  if (href.startsWith('/') && !external && rest.download === undefined) {
    return (
      <Link to={href} className={cls} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
      {children}
    </a>
  );
}
