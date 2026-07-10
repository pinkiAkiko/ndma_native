import { useEffect, useState } from 'react';
import type { BannerSlide } from '@/types/common';
import { fetchHomeBanners } from '@/services/api/pagesService';

export function useHomeBanners() {
  const [banners, setBanners] = useState<BannerSlide[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchHomeBanners()
      .then(data => { if (!cancelled) setBanners(data); })
      .catch(err => { if (!cancelled) setError(err instanceof Error ? err.message : 'Failed to load banners.'); })
      .finally(() => { if (!cancelled) setIsLoading(false); });
    return () => { cancelled = true; };
  }, []);

  return { banners, isLoading, error };
}
