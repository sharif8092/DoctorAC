import { useEffect } from 'react';
import { WEBSITE_URL, COMPANY_NAME } from './constants';

interface PageMetaOptions {
  title: string;
  description: string;
  path?: string;
  robots?: string;
}

export function usePageMeta({ title, description, path = '/', robots = 'index, follow' }: PageMetaOptions) {
  useEffect(() => {
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    const canonicalUrl = normalizedPath === '/'
      ? WEBSITE_URL
      : `${WEBSITE_URL.replace(/\/$/, '')}${normalizedPath}`;

    document.title = title;

    const setMeta = (selector: string, attr: string, value: string, createTag?: () => HTMLElement) => {
      let el = document.querySelector(selector) as HTMLElement | null;
      if (!el && createTag) {
        el = createTag();
        document.head.appendChild(el);
      }
      if (el) {
        el.setAttribute(attr, value);
      }
    };

    setMeta('meta[name="description"]', 'content', description, () => {
      const m = document.createElement('meta');
      m.setAttribute('name', 'description');
      return m;
    });

    setMeta('meta[property="og:title"]', 'content', title, () => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:title');
      return m;
    });

    setMeta('meta[property="og:description"]', 'content', description, () => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:description');
      return m;
    });

    setMeta('meta[property="og:url"]', 'content', canonicalUrl, () => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:url');
      return m;
    });

    setMeta('meta[property="og:site_name"]', 'content', COMPANY_NAME, () => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:site_name');
      return m;
    });

    setMeta('meta[name="robots"]', 'content', robots, () => {
      const m = document.createElement('meta');
      m.setAttribute('name', 'robots');
      return m;
    });

    setMeta('link[rel="canonical"]', 'href', canonicalUrl, () => {
      const l = document.createElement('link');
      l.setAttribute('rel', 'canonical');
      return l;
    });
  }, [title, description, path, robots]);
}
