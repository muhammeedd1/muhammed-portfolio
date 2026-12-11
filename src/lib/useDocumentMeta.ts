import { useEffect } from 'react';
import { seo } from '../data/profile';

/** Updates <title>, meta description and canonical URL for client-side routes. */
export function useDocumentMeta(title?: string, description?: string, path = '/') {
  useEffect(() => {
    document.title = title ? `${title} — ${seo.siteName}` : seo.defaultTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description ?? seo.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', `${__SITE_URL__}${path}`);
  }, [title, description, path]);
}
