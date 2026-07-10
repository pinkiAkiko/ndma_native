import { useCallback, useEffect, useState } from 'react';
import type { NewsArticle } from '@/types/news';
import { fetchNews, fetchNewsById } from '@/services/api/newsService';

interface UseNewsListResult {
  articles: NewsArticle[];
  isLoading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

export function useNewsList(page = 1): UseNewsListResult {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchNews(page);
      setArticles(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load news.');
    } finally {
      setIsLoading(false);
    }
  }, [page]);

  useEffect(() => { load(); }, [load]);

  return { articles, isLoading, error, refresh: load };
}

interface UseNewsDetailResult {
  article: NewsArticle | null;
  isLoading: boolean;
  error: string | null;
}

export function useNewsDetail(id: string): UseNewsDetailResult {
  const [article, setArticle] = useState<NewsArticle | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setError(null);

    fetchNewsById(id)
      .then(data => { if (!cancelled) setArticle(data); })
      .catch(err => { if (!cancelled) setError(err instanceof Error ? err.message : 'Failed to load article.'); })
      .finally(() => { if (!cancelled) setIsLoading(false); });

    return () => { cancelled = true; };
  }, [id]);

  return { article, isLoading, error };
}
