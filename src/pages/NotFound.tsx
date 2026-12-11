import { ArrowLeft } from 'lucide-react';
import { ButtonLink } from '../components/Button';
import { useDocumentMeta } from '../lib/useDocumentMeta';

export default function NotFound() {
  useDocumentMeta('Page not found', undefined, '/404');
  return (
    <section className="relative isolate flex min-h-[80svh] items-center pt-24">
      <div className="bg-hero-glow absolute inset-0 -z-10" aria-hidden="true" />
      <div className="container-page text-center">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-5 text-4xl font-medium tracking-tight text-fg sm:text-6xl">
          This page <span className="serif-accent">doesn't exist.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-fg-muted">The link may be outdated, or the address mistyped.</p>
        <div className="mt-10 flex justify-center">
          <ButtonLink href="/" variant="primary">
            <ArrowLeft className="h-4 w-4" /> Back to the homepage
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
