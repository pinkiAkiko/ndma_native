import { useCallback, useEffect, useState } from 'react';
import type { Resource, DisasterType, DosDontsItem, ActivityItem, VideoItem, ImportantWebsite } from '@/types/resources';
import {
  fetchResources,
  fetchResourceById,
  fetchDisasterTypes,
  fetchDosDonts,
  fetchActivities,
  fetchVideos,
  fetchImportantWebsites,
} from '@/services/api/resourcesService';

interface UseResourcesResult {
  resources: Resource[];
  isLoading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

export function useResources(category?: string): UseResourcesResult {
  const [resources, setResources] = useState<Resource[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchResources(category);
      setResources(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load resources.');
    } finally {
      setIsLoading(false);
    }
  }, [category]);

  useEffect(() => { load(); }, [load]);

  return { resources, isLoading, error, refresh: load };
}

export function useResourceDetail(id: string) {
  const [resource, setResource] = useState<Resource | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    fetchResourceById(id)
      .then(data => { if (!cancelled) setResource(data); })
      .catch(err => { if (!cancelled) setError(err instanceof Error ? err.message : 'Failed to load resource.'); })
      .finally(() => { if (!cancelled) setIsLoading(false); });
    return () => { cancelled = true; };
  }, [id]);

  return { resource, isLoading, error };
}

function makeSimpleHook<T>(fetcher: () => Promise<T[]>) {
  return function useData() {
    const [data, setData] = useState<T[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
      let cancelled = false;
      setIsLoading(true);
      fetcher()
        .then(d => { if (!cancelled) setData(d); })
        .catch(err => { if (!cancelled) setError(err instanceof Error ? err.message : 'Failed to load.'); })
        .finally(() => { if (!cancelled) setIsLoading(false); });
      return () => { cancelled = true; };
    }, []);

    return { data, isLoading, error };
  };
}

export const useDisasterTypes = makeSimpleHook<DisasterType>(fetchDisasterTypes);
export const useDosDonts = makeSimpleHook<DosDontsItem>(fetchDosDonts);
export const useActivities = makeSimpleHook<ActivityItem>(() => fetchActivities(5));
export const useVideos = makeSimpleHook<VideoItem>(() => fetchVideos(5));
export const useImportantWebsites = makeSimpleHook<ImportantWebsite>(fetchImportantWebsites);
