import { useEffect, useState } from 'react';
import { fetchPageById } from '@/services/api/pagesService';

interface PageContent {
  title: string;
  body: string;
}

function usePage(fetcher: () => Promise<PageContent | null>) {
  const [page, setPage] = useState<PageContent | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetcher()
      .then(data => { if (!cancelled) setPage(data); })
      .catch(err => { if (!cancelled) setError(err instanceof Error ? err.message : 'Failed to load page.'); })
      .finally(() => { if (!cancelled) setIsLoading(false); });
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { page, isLoading, error };
}

// nid 2 = "Introduction", the closest real Drupal content to an About page.
export function useAboutPage() {
  return usePage(() => fetchPageById(2));
}

// nid 14 = "Contact Us". Looked up by nid, not path alias — this Drupal
// install's JSON:API errors on `filter[path.alias]` (a known core
// limitation filtering computed path fields without a contrib module), and
// the path_alias resource isn't listable by anonymous users either.
export function useContactPage() {
  return usePage(() => fetchPageById(14));
}
