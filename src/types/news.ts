import type { Language } from './common';

export interface NewsArticle {
  id: string;
  title: string;
  body: string;        // HTML from Drupal body field
  summary: string;     // Plain text — shown in cards/lists
  imageUrl: string | null;
  createdAt: string;
  changedAt: string;
  category: string;
  tags: string[];
  path: string;        // e.g. /news/article-slug
  language: Language;
  author: string;
}

export type NewsCategory = 'All' | 'Preparedness' | 'Response' | 'Technology' | 'Training' | 'Policy';
