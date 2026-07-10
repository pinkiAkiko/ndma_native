import { API_CONFIG, QS } from '@/constants/api';
import type { NewsArticle } from '@/types/news';
import type { DrupalApiResponse, DrupalArticle, DrupalWhatsNew } from '@/types/drupal';
import { resolveImageUrl } from '@/types/drupal';
import { MOCK_NEWS } from '@/services/mock/news.mock';
import { apiGet, mockDelay } from './client';

// ── Transformers ─────────────────────────────────────────────────────────────

function fromArticle(
  node: DrupalArticle,
  included: DrupalApiResponse<DrupalArticle>['included'] = [],
): NewsArticle {
  return {
    id: node.id,
    title: node.attributes.title,
    body: node.attributes.body?.processed ?? '',
    summary: node.attributes.body?.summary ?? node.attributes.field_summary ?? '',
    imageUrl: resolveImageUrl(node, included),
    createdAt: node.attributes.created,
    changedAt: node.attributes.changed,
    category: 'Preparedness',                   // TODO: map from taxonomy relationship
    tags: [],                                    // TODO: map from field_tags relationship
    path: node.attributes.path?.alias ?? `/node/${node.id}`,
    language: node.attributes.langcode === 'hi' ? 'hi' : 'en',
    author: 'NDMA',
  };
}

function fromWhatsNew(
  node: DrupalWhatsNew,
  included: DrupalApiResponse<DrupalWhatsNew>['included'] = [],
): NewsArticle {
  return {
    id: node.id,
    title: node.attributes.title,
    body: node.attributes.body?.processed ?? node.attributes.field_description?.processed ?? '',
    summary: node.attributes.body?.summary ?? '',
    imageUrl: resolveImageUrl(node, included),
    createdAt: node.attributes.field_date ?? node.attributes.created,
    changedAt: node.attributes.changed,
    category: node.attributes.field_category ?? "What's New",
    tags: [],
    path: node.attributes.path?.alias ?? `/node/${node.id}`,
    language: node.attributes.langcode === 'hi' ? 'hi' : 'en',
    author: 'NDMA',
  };
}

// ── Public API ────────────────────────────────────────────────────────────────

export async function fetchNews(
  page = 1,
  perPage = API_CONFIG.PAGE_SIZE,
): Promise<NewsArticle[]> {
  if (API_CONFIG.USE_MOCK) {
    await mockDelay();
    return MOCK_NEWS.slice((page - 1) * perPage, page * perPage);
  }

  const offset = (page - 1) * perPage;
  const response = await apiGet<DrupalApiResponse<DrupalArticle>>(
    `${API_CONFIG.ENDPOINTS.ARTICLES}?include=field_image&${QS.published}&${QS.newestFirst}&page[limit]=${perPage}&page[offset]=${offset}`,
  );
  return response.data.map(n => fromArticle(n, response.included));
}

export async function fetchNewsById(id: string): Promise<NewsArticle | null> {
  if (API_CONFIG.USE_MOCK) {
    await mockDelay(400);
    return MOCK_NEWS.find(n => n.id === id) ?? null;
  }

  const response = await apiGet<{ data: DrupalArticle; included?: DrupalApiResponse<DrupalArticle>['included'] }>(
    `${API_CONFIG.ENDPOINTS.ARTICLES}/${id}?include=field_image`,
  );
  return fromArticle(response.data, response.included);
}

/** What's New items (node/what_s_new) — shown in the WhatsNewList section */
export async function fetchWhatsNew(
  page = 1,
  perPage = 5,
): Promise<NewsArticle[]> {
  if (API_CONFIG.USE_MOCK) {
    await mockDelay();
    return MOCK_NEWS.slice(0, perPage);
  }

  const offset = (page - 1) * perPage;
  const response = await apiGet<DrupalApiResponse<DrupalWhatsNew>>(
    `${API_CONFIG.ENDPOINTS.WHATS_NEW}?include=field_image&${QS.published}&${QS.newestFirst}&page[limit]=${perPage}&page[offset]=${offset}`,
  );
  return response.data.map(n => fromWhatsNew(n, response.included));
}
