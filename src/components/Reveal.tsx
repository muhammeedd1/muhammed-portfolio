import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

/**
 * Subtle fade-and-rise when an element reaches the viewport.
 *
 * Robust by design: an element is revealed once its top is above the bottom
 * of the viewport — including when the user jumps *past* it (anchor links,
 * Home/End keys, fast flings), so content can never stay hidden.
 */

const pending = new Map<Element, () => void>();
let scheduled = false;
let listening = false;

function check() {
  scheduled = false;
  const limit = window.innerHeight * 0.92;
  pending.forEach((reveal, el) => {
    if (el.getBoundingClientRect().top < limit) {
      reveal();
      pending.delete(el);
    }
  });
}

function schedule() {
  if (!scheduled) {
    scheduled = true;
    requestAnimationFrame(check);
  }
}

function register(el: Element, reveal: () => void) {
  if (!listening) {
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    listening = true;
  }
  pending.set(el, reveal);
  schedule();
  return () => {
    pending.delete(el);
  };
}

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'li' | 'section';
}

export function Reveal({ children, delay = 0, className = '', as: Tag = 'div' }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return register(el, () => setVisible(true));
  }, []);

  return (
    <Tag
      ref={ref as never}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ '--reveal-delay': `${delay}s` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
