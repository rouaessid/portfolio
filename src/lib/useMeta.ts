import { useEffect } from 'react';

/** Sets the document title and description for each route (basic SEO for a SPA). */
export function useMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = title;
    const set = (selector: string, value: string) => {
      document.head.querySelector<HTMLMetaElement>(selector)?.setAttribute('content', value);
    };
    set('meta[property="og:title"]', title);
    if (description) {
      set('meta[name="description"]', description);
      set('meta[property="og:description"]', description);
    }
  }, [title, description]);
}
