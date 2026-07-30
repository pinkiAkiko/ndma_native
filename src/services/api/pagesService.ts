import { API_CONFIG, QS } from '@/constants/api';
import type { BannerLink, BannerSlide } from '@/types/common';
import { findElements, parseHtml, textContent } from '@/utils/htmlParser';
import type { DrupalApiResponse, DrupalBanner } from '@/types/drupal';
import { resolveImageUrl } from '@/types/drupal';
import { MOCK_BANNERS } from '@/services/mock/home.mock';
import { NDMA_COLORS } from '@/constants/theme';
import { stripHtml } from '@/utils/html';
import { apiGet, mockDelay } from './client';

// field_subtitle/field_link/field_bg_color don't exist on node--banner — only
// body (rich text) and field_banner_image (a direct file, not Media) do.
//
// The node title is an editor-facing label ("Banner 2", "9b", "1a") and must
// never be shown. The real slide content is structured inside the body:
//   <h6>8</h6>                      → the PM agenda point number (eyebrow)
//   <h2>Build on local capacity…</h2> → the headline
//   <p><a href="/prime-minister-8">Our Initiatives</a> …</p> → the CTAs
function fromBanner(
  node: DrupalBanner,
  included: DrupalApiResponse<DrupalBanner>['included'] = [],
): BannerSlide {
  const tree = parseHtml(node.attributes.body?.processed ?? '');

  const firstText = (tag: string) => {
    for (const element of findElements(tree, tag)) {
      const text = textContent(element).trim();
      if (text) return text;
    }
    return '';
  };

  const links: BannerLink[] = [];
  for (const anchor of findElements(tree, 'a')) {
    const href = anchor.attrs.href?.trim();
    const label = textContent(anchor).trim();
    if (!href || !label || !isInAppPath(href)) continue;
    const path = normalizePath(href);
    if (links.some(link => link.path === path)) continue;
    links.push({ label, path });
  }

  const title = firstText('h2') || firstText('h1') || firstText('h3');
  // Paragraph text only, so the CTA labels don't leak into the subtitle.
  const paragraph = findElements(tree, 'p')
    .map(p => textContent(p).trim())
    .find(text => text && !links.some(link => text.startsWith(link.label)));

  return {
    id: node.id,
    eyebrow: firstText('h6') || null,
    // Fall back to the flattened body only when there's no heading at all —
    // never to node.attributes.title, which is an internal admin label.
    title: title || stripHtml(node.attributes.body?.processed ?? ''),
    subtitle: paragraph ?? '',
    imageUrl: resolveImageUrl(node, included, 'field_banner_image'),
    backgroundColor: NDMA_COLORS.primary,
    links,
  };
}

export async function fetchHomeBanners(): Promise<BannerSlide[]> {
  if (API_CONFIG.USE_MOCK) {
    await mockDelay(300);
    return MOCK_BANNERS;
  }

  const response = await apiGet<DrupalApiResponse<DrupalBanner>>(
    `${API_CONFIG.ENDPOINTS.BANNERS}?include=field_banner_image&filter[status]=1&sort=-created&page[limit]=12`,
  );

  // Editors keep near-duplicate slides (e.g. "9a"/"9b" are both agenda 10),
  // which would otherwise show as two identical frames in the carousel.
  const slides: BannerSlide[] = [];
  const seen = new Set<string>();
  for (const node of response.data) {
    const slide = fromBanner(node, response.included);
    if (!slide.title.trim() && !slide.imageUrl) continue;
    const key = `${slide.eyebrow ?? ''}|${slide.title}`;
    if (seen.has(key)) continue;
    seen.add(key);
    slides.push(slide);
  }
  return slides;
}

// ── Page index (alias → node) ───────────────────────────────────────────────
// Filtering node--page by `path.alias` returns a 500 on this Drupal install:
// core JSON:API can't filter computed path fields, decoupled_router isn't
// installed on ndma.gov.in, and the path_alias resource isn't listable
// anonymously either. The alias IS present in each node's own attributes
// though, so we pull a lightweight index once and resolve aliases in-app.

export interface PageIndexEntry {
  uuid: string;
  nid: number;
  title: string;
  alias: string | null;
  created: string;
}

interface PageIndexNode {
  id: string;
  attributes: {
    title: string;
    created: string;
    drupal_internal__nid: number;
    path?: { alias: string | null } | null;
  };
}

const INDEX_PAGE_SIZE = 50;
// ~200 pages live on ndma.gov.in today; this caps a runaway pagination loop.
const MAX_INDEX_REQUESTS = 20;

let pageIndexPromise: Promise<PageIndexEntry[]> | null = null;

async function loadPageIndex(): Promise<PageIndexEntry[]> {
  const entries: PageIndexEntry[] = [];
  let offset = 0;

  for (let request = 0; request < MAX_INDEX_REQUESTS; request++) {
    // Sparse fieldset — titles + aliases only, so the whole site index is small.
    const response = await apiGet<DrupalApiResponse<PageIndexNode>>(
      `${API_CONFIG.ENDPOINTS.PAGES}?fields[node--page]=title,path,created,drupal_internal__nid` +
        `&${QS.published}&page[limit]=${INDEX_PAGE_SIZE}&page[offset]=${offset}`,
    );

    for (const node of response.data) {
      entries.push({
        uuid: node.id,
        nid: node.attributes.drupal_internal__nid,
        title: node.attributes.title,
        alias: node.attributes.path?.alias ?? null,
        created: node.attributes.created,
      });
    }

    if (!response.links?.next || response.data.length === 0) break;
    offset += INDEX_PAGE_SIZE;
  }

  return entries;
}

// Cached for the app session — the index only changes when editors add pages.
export function fetchPageIndex(): Promise<PageIndexEntry[]> {
  if (!pageIndexPromise) {
    pageIndexPromise = loadPageIndex().catch(error => {
      pageIndexPromise = null; // let the next caller retry after a network blip
      throw error;
    });
  }
  return pageIndexPromise;
}

// Reduce any nav href to a site-relative path: "https://ndma.gov.in/dm-act?x=1"
// and "/dm-act" both become "/dm-act".
export function normalizePath(href: string): string {
  let path = href.trim();
  for (const origin of ['https://ndma.gov.in', 'http://ndma.gov.in', API_CONFIG.BASE_URL]) {
    if (origin && path.startsWith(origin)) path = path.slice(origin.length);
  }
  path = path.split('#')[0].split('?')[0];
  if (!path.startsWith('/')) path = `/${path}`;
  // Drupal aliases have no trailing slash.
  if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1);
  try {
    return decodeURIComponent(path);
  } catch {
    return path;
  }
}

// True when a link points at content this app can render natively — i.e. an
// ndma.gov.in page path, not a PDF, a file download, or another domain.
export function isInAppPath(href: string): boolean {
  const isNdmaHost =
    href.startsWith('/') ||
    href.startsWith('https://ndma.gov.in') ||
    href.startsWith('http://ndma.gov.in');
  if (!isNdmaHost) return false;

  const path = normalizePath(href);
  if (/\.(pdf|docx?|xlsx?|pptx?|zip|jpe?g|png|mp4)$/i.test(path)) return false;
  // /sites/default/files/... is Drupal's file directory, and /kids is a
  // static microsite — neither is a renderable node.
  if (path.startsWith('/sites/') || path.startsWith('/kids')) return false;
  return true;
}

export async function resolvePagePath(href: string): Promise<PageIndexEntry | null> {
  const path = normalizePath(href);
  const index = await fetchPageIndex();

  // "/node/2" style links reference the internal nid directly.
  const nodeMatch = path.match(/^\/node\/(\d+)$/);
  if (nodeMatch) {
    const nid = Number(nodeMatch[1]);
    return index.find(entry => entry.nid === nid) ?? null;
  }

  return index.find(entry => entry.alias === path) ?? null;
}

export interface PageContent {
  title: string;
  body: string;
  nid: number;
  alias: string | null;
}

async function fetchPageByUuid(entry: PageIndexEntry): Promise<PageContent> {
  const response = await apiGet<{
    data: { attributes: { title: string; body?: { processed?: string } | null } };
  }>(`${API_CONFIG.ENDPOINTS.PAGES}/${entry.uuid}?fields[node--page]=title,body`);

  return {
    title: response.data.attributes.title || entry.title,
    body: response.data.attributes.body?.processed ?? '',
    nid: entry.nid,
    alias: entry.alias,
  };
}

// Resolve a nav href (alias or /node/N) to real page content.
export async function fetchPageByPath(href: string): Promise<PageContent | null> {
  if (API_CONFIG.USE_MOCK) return null;

  const entry = await resolvePagePath(href);
  if (!entry) return null;
  return fetchPageByUuid(entry);
}

export async function fetchPageByAlias(alias: string): Promise<PageContent | null> {
  return fetchPageByPath(alias);
}

// Some pages (e.g. the "Introduction" About content) have no path alias, so
// they're looked up by their internal Drupal node ID instead.
export async function fetchPageById(nid: number): Promise<PageContent | null> {
  if (API_CONFIG.USE_MOCK) return null;

  const index = await fetchPageIndex();
  const entry = index.find(item => item.nid === nid);
  if (entry) return fetchPageByUuid(entry);

  // Not in the published index — try a direct filtered lookup as a fallback.
  const response = await apiGet<{
    data: {
      id: string;
      attributes: {
        title: string;
        body?: { processed?: string } | null;
        path?: { alias: string | null } | null;
      };
    }[];
  }>(`${API_CONFIG.ENDPOINTS.PAGES}?filter[drupal_internal__nid]=${nid}&${QS.published}`);

  const node = response.data[0];
  if (!node) return null;
  return {
    title: node.attributes.title,
    body: node.attributes.body?.processed ?? '',
    nid,
    alias: node.attributes.path?.alias ?? null,
  };
}
