import { API_CONFIG, QS } from '@/constants/api';
import type { NewsArticle } from '@/types/news';
import type {
  DrupalApiResponse, DrupalArticle, DrupalWhatsNew, DrupalIncluded, DrupalRelationshipItem,
} from '@/types/drupal';
import { resolveFileUrl, resolveImageUrl } from '@/types/drupal';
import { MOCK_NEWS } from '@/services/mock/news.mock';
import { stripHtml } from '@/utils/html';
import { ApiError, apiGet, mockDelay } from './client';

// ── Transformers ─────────────────────────────────────────────────────────────

// Resolves a taxonomy_term entity_reference relationship (e.g. field_tags)
// into the plain term names, using the `included` array from the response.
function resolveTermNames(
  node: { relationships: Record<string, { data: DrupalRelationshipItem | DrupalRelationshipItem[] | null }> },
  included: DrupalIncluded[],
  field: string,
): string[] {
  const rel = node.relationships[field]?.data;
  const items = rel ? (Array.isArray(rel) ? rel : [rel]) : [];
  return items
    .map(item => included.find(i => i.id === item.id))
    .filter((term): term is DrupalIncluded => !!term)
    .map(term => term.attributes.name as string)
    .filter(Boolean);
}

function fromArticle(
  node: DrupalArticle,
  included: DrupalApiResponse<DrupalArticle>['included'] = [],
): NewsArticle {
  const tags = resolveTermNames(node, included, 'field_tags');
  return {
    id: node.id,
    title: node.attributes.title,
    body: node.attributes.body?.processed ?? '',
    summary: node.attributes.body?.summary ?? '',
    imageUrl: resolveImageUrl(node, included),
    createdAt: node.attributes.created,
    changedAt: node.attributes.changed,
    category: tags[0] ?? 'News',
    tags,
    path: node.attributes.path?.alias ?? `/node/${node.id}`,
    language: node.attributes.langcode === 'hi' ? 'hi' : 'en',
    author: 'NDMA',
    source: 'article',
  };
}

// what_s_new has no image field and no taxonomy. In practice field_text_field
// is empty on every published item — the headline lives in the title, and the
// detail is either an off-site press release (field_what_new_link) or an
// attached document. Both are surfaced so the item is still actionable.
function fromWhatsNew(
  node: DrupalWhatsNew,
  included: DrupalIncluded[] = [],
): NewsArticle {
  const body = node.attributes.field_text_field?.processed ?? '';
  const summary = stripHtml(body);
  return {
    id: node.id,
    title: node.attributes.title,
    body,
    summary: summary || node.attributes.title,
    imageUrl: null,
    createdAt: node.attributes.created,
    changedAt: node.attributes.changed,
    category: "What's New",
    tags: [],
    path: node.attributes.path?.alias ?? `/node/${node.id}`,
    language: node.attributes.langcode === 'hi' ? 'hi' : 'en',
    author: 'NDMA',
    source: 'whats_new',
    externalUrl: node.attributes.field_what_new_link?.uri ?? null,
    attachmentUrl: resolveFileUrl(node, included, 'field_whats_new_file_upload'),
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
    `${API_CONFIG.ENDPOINTS.ARTICLES}?include=field_image,field_tags&${QS.published}&${QS.newestFirst}&page[limit]=${perPage}&page[offset]=${offset}`,
  );
  if (response.data.length) return response.data.map(n => fromArticle(n, response.included));

  // node--article has no published content on ndma.gov.in — the site's actual
  // news stream is What's New, so use it rather than showing an empty tab.
  return fetchWhatsNew(page, perPage);
}

export async function fetchNewsById(id: string): Promise<NewsArticle | null> {
  if (API_CONFIG.USE_MOCK) {
    await mockDelay(400);
    return MOCK_NEWS.find(n => n.id === id) ?? null;
  }

  // The list can mix both bundles, and a UUID doesn't say which it is, so try
  // article first and fall back to what_s_new on a 404.
  try {
    const response = await apiGet<{
      data: DrupalArticle;
      included?: DrupalApiResponse<DrupalArticle>['included'];
    }>(`${API_CONFIG.ENDPOINTS.ARTICLES}/${id}?include=field_image,field_tags`);
    return fromArticle(response.data, response.included);
  } catch (error) {
    if (!(error instanceof ApiError) || error.status !== 404) throw error;
  }

  const response = await apiGet<{
    data: DrupalWhatsNew;
    included?: DrupalIncluded[];
  }>(`${API_CONFIG.ENDPOINTS.WHATS_NEW}/${id}?include=field_whats_new_file_upload`);
  return fromWhatsNew(response.data, response.included);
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
    `${API_CONFIG.ENDPOINTS.WHATS_NEW}?include=field_whats_new_file_upload&${QS.published}&${QS.newestFirst}` +
      `&page[limit]=${perPage}&page[offset]=${offset}`,
  );
  return response.data.map(n => fromWhatsNew(n, response.included));
}
