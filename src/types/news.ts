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
  /** Drupal bundle this came from — article and what_s_new are fetched differently. */
  source?: 'article' | 'whats_new';
  /** what_s_new items often link to an off-site press release instead of having a body. */
  externalUrl?: string | null;
  /** Attached document (PDF etc.), when the item has one. */
  attachmentUrl?: string | null;
}

export type NewsCategory = 'All' | 'Preparedness' | 'Response' | 'Technology' | 'Training' | 'Policy';
