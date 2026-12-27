import { useEffect } from 'react';
import { getCanonicalUrl, SITE_CONFIG } from '../config/site';

interface SeoMetaProps {
  title: string;
  description: string;
  path?: string;
  noIndex?: boolean;
}

const SeoMeta = ({ title, description, path = '/', noIndex = false }: SeoMetaProps) => {
  useEffect(() => {
    const fullTitle = title.includes(SITE_CONFIG.brandName)
      ? title
      : `${title} | ${SITE_CONFIG.brandName}`;
    document.title = fullTitle;

    const setMeta = (selector: string, attr: 'content', value: string, create?: () => HTMLMetaElement) => {
      let el = document.head.querySelector<HTMLMetaElement>(selector);
      if (!el && create) {
        el = create();
        document.head.appendChild(el);
      }
      if (el) el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', 'content', description, () => {
      const m = document.createElement('meta');
      m.setAttribute('name', 'description');
      return m;
    });

    setMeta('meta[name="robots"]', 'content', noIndex ? 'noindex, nofollow' : 'index, follow', () => {
      const m = document.createElement('meta');
      m.setAttribute('name', 'robots');
      return m;
    });

    setMeta('meta[property="og:title"]', 'content', fullTitle, () => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:title');
      return m;
    });

    setMeta('meta[property="og:description"]', 'content', description, () => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:description');
      return m;
    });

    const canonicalHref = getCanonicalUrl(path);
    if (SITE_CONFIG.siteUrl) {
      let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', canonicalHref);

      setMeta('meta[property="og:url"]', 'content', canonicalHref, () => {
        const m = document.createElement('meta');
        m.setAttribute('property', 'og:url');
        return m;
      });
    }
  }, [title, description, path, noIndex]);

  return null;
};

export default SeoMeta;
