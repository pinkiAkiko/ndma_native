import { API_CONFIG, QS } from '@/constants/api';
import type {
  Resource, ResourceCategory, DisasterType, DosDontsItem,
  ActivityItem, VideoItem, ImportantWebsite,
} from '@/types/resources';
import type {
  DrupalApiResponse, DrupalDosDonts, DrupalVideo, DrupalEvent, DrupalIncluded,
} from '@/types/drupal';
import { MAIN_NAV, type NavLeaf } from '@/constants/navigation';
import { fetchPageIndex, isInAppPath, normalizePath } from './pagesService';
import { resolveImageUrl } from '@/types/drupal';
import {
  MOCK_RESOURCES, MOCK_DISASTER_TYPES, MOCK_DOS_DONTS,
  MOCK_ACTIVITIES, MOCK_VIDEOS, MOCK_IMPORTANT_WEBSITES,
} from '@/services/mock/resources.mock';
import { stripHtml } from '@/utils/html';
import { findElements, parseHtml, textContent } from '@/utils/htmlParser';
import { apiGet, mockDelay } from './client';

// ── Transformers ─────────────────────────────────────────────────────────────

// node--natural_hazards is no longer used as the Resources source: it has 0
// published rows on ndma.gov.in, so the tab was always empty. Resources now
// come from the site's real Resources menu — see fetchResources below.

// Extract plain-text <li> items from a chunk of Drupal rich-text HTML.
function extractListItems(html: string): string[] {
  return [...html.matchAll(/<li[^>]*>(.*?)<\/li>/gs)]
    .map(m => stripHtml(m[1]).trim())
    .filter(Boolean);
}

// do_s_and_don_ts has no field_dos/field_donts — the real safety-tips list
// lives on the linked field_details_page node's body as <ul><li> HTML.
function fromDosDonts(
  node: DrupalDosDonts,
  included: DrupalIncluded[] = [],
): DosDontsItem {
  const detailRel = node.relationships.field_details_page?.data;
  const detailId = detailRel && !Array.isArray(detailRel) ? detailRel.id : null;
  const detailPage = detailId ? included.find(i => i.id === detailId) : undefined;
  const detailBody = (detailPage?.attributes.body as { processed?: string } | undefined)?.processed ?? '';

  const tips = extractListItems(detailBody);
  return {
    id: node.id,
    title: node.attributes.title,
    imageUrl: resolveImageUrl(node, included),
    tips: tips.length ? tips : [stripHtml(node.attributes.body?.processed ?? '')].filter(Boolean),
  };
}

// field_video_link is null on every published video node — editors embed the
// clip in the body instead, as <video><source src="/sites/default/files/…mp4">
// (or occasionally a YouTube <iframe>). Pull the URL out of that markup.
function extractVideoUrl(html: string): string | null {
  const source =
    html.match(/<source[^>]+src=["']([^"']+)["']/i) ??
    html.match(/<video[^>]+src=["']([^"']+)["']/i) ??
    html.match(/<iframe[^>]+src=["']([^"']+)["']/i) ??
    html.match(/href=["']([^"']+\.mp4)["']/i);
  if (!source) return null;

  // Several filenames contain literal spaces ("Cool cities.mp4"), which make
  // an unusable URL — encode them without touching the rest of the path.
  const url = source[1].replace(/&amp;/g, '&').trim().replace(/ /g, '%20');
  if (!url) return null;
  // Drupal returns these root-relative; expo-web-browser needs absolute.
  return url.startsWith('http') ? url : `${API_CONFIG.BASE_URL}${url.startsWith('/') ? '' : '/'}${url}`;
}

function fromDrupalVideo(
  node: DrupalVideo,
  videoUrl: string,
  included: DrupalApiResponse<DrupalVideo>['included'] = [],
): VideoItem {
  return {
    id: node.id,
    title: node.attributes.title,
    thumbnailUrl: resolveImageUrl(node, included),
    videoUrl,
  };
}

// node--event has no date/location/category field — just title + image.
// The base `created` date stands in for an activity date.
function fromEvent(
  node: DrupalEvent,
  included: DrupalApiResponse<DrupalEvent>['included'] = [],
): ActivityItem {
  return {
    id: node.id,
    title: node.attributes.title,
    imageUrl: resolveImageUrl(node, included),
    date: node.attributes.created,
  };
}

// ── Public API ────────────────────────────────────────────────────────────────

// The Resources tab mirrors the website's own Resources menu. Those entries
// are all node--page documents, so each nav leaf is resolved against the live
// page index — anything Drupal no longer publishes simply drops out, and the
// titles/dates come from Drupal rather than being hardcoded here.
const RESOURCE_CATEGORY_BY_ID: Record<string, ResourceCategory> = {
  'rsc-annual': 'Reports',
  'rsc-reports': 'Reports',
  'rsc-forest': 'Reports',
  'rsc-flood-atlas': 'Reports',
  'rsc-landslide-atlas': 'Reports',
  'rsc-draft': 'Policies',
  'rsc-tech': 'Publications',
  'rsc-booklets': 'Publications',
  'rsc-samvaad': 'Publications',
  'gov-guidelines': 'Guidelines',
  'gov-sops': 'SOP',
  'gov-dm-policy': 'Policies',
  'gov-dm-plan': 'Policies',
  'gov-dm-templates': 'SOP',
};

function categoryForNavLeaf(id: string): ResourceCategory {
  if (RESOURCE_CATEGORY_BY_ID[id]) return RESOURCE_CATEGORY_BY_ID[id];
  if (id.startsWith('aw-')) return 'Guidelines';   // Awareness pages
  if (id.startsWith('sl-')) return 'Publications'; // Sign-language videos
  return 'Other';
}

// Flatten the Resources menu (plus the document-bearing Governance entries)
// into a single list of candidate leaves.
function resourceNavLeaves(): NavLeaf[] {
  const leaves: NavLeaf[] = [];
  for (const top of MAIN_NAV) {
    if (top.id !== 'resources' && top.id !== 'governance') continue;
    for (const child of top.children ?? []) {
      if ('children' in child && Array.isArray(child.children)) leaves.push(...child.children);
      else leaves.push(child as NavLeaf);
    }
  }
  return leaves;
}

export async function fetchResources(
  category?: string,
  page = 1,
  perPage = API_CONFIG.PAGE_SIZE,
): Promise<Resource[]> {
  if (API_CONFIG.USE_MOCK) {
    await mockDelay();
    const all = category && category !== 'All'
      ? MOCK_RESOURCES.filter(r => r.category === category)
      : MOCK_RESOURCES;
    return all.slice((page - 1) * perPage, page * perPage);
  }

  const index = await fetchPageIndex();
  const byAlias = new Map(index.filter(e => e.alias).map(e => [e.alias as string, e]));
  const byNid = new Map(index.map(e => [e.nid, e]));

  const resources: Resource[] = [];
  const seen = new Set<string>();

  for (const leaf of resourceNavLeaves()) {
    const path = normalizePath(leaf.href);
    const isPdf = /\.pdf$/i.test(path);

    // A direct PDF link in the menu is still a resource — just not a page.
    if (isPdf && leaf.href.startsWith('http')) {
      if (seen.has(leaf.href)) continue;
      seen.add(leaf.href);
      resources.push({
        id: leaf.id,
        title: leaf.label,
        description: '',
        fileUrl: leaf.href,
        imageUrl: null,
        type: 'pdf',
        category: categoryForNavLeaf(leaf.id),
        createdAt: new Date(0).toISOString(),
        language: 'en',
        pagePath: null,
      });
      continue;
    }

    if (!isInAppPath(leaf.href)) continue;

    const nodeMatch = path.match(/^\/node\/(\d+)$/);
    const entry = nodeMatch ? byNid.get(Number(nodeMatch[1])) : byAlias.get(path);
    if (!entry || seen.has(entry.uuid)) continue;
    seen.add(entry.uuid);

    resources.push({
      id: entry.uuid,
      // Prefer Drupal's own title; fall back to the menu label.
      title: entry.title?.trim() || leaf.label,
      description: '',
      fileUrl: null,
      imageUrl: null,
      type: 'doc',
      category: categoryForNavLeaf(leaf.id),
      createdAt: entry.created,
      language: 'en',
      pagePath: entry.alias ?? `/node/${entry.nid}`,
    });
  }

  const filtered =
    category && category !== 'All'
      ? resources.filter(r => r.category === category)
      : resources;

  return filtered.slice((page - 1) * perPage, page * perPage);
}

export async function fetchResourceById(id: string): Promise<Resource | null> {
  if (API_CONFIG.USE_MOCK) {
    await mockDelay(400);
    return MOCK_RESOURCES.find(r => r.id === id) ?? null;
  }

  // Resource ids are page UUIDs (see fetchResources).
  const entry = (await fetchPageIndex()).find(e => e.uuid === id);
  if (!entry) return null;

  return {
    id: entry.uuid,
    title: entry.title,
    description: '',
    fileUrl: null,
    imageUrl: null,
    type: 'doc',
    category: 'Other',
    createdAt: entry.created,
    language: 'en',
    pagePath: entry.alias ?? `/node/${entry.nid}`,
  };
}

export async function fetchDisasterTypes(): Promise<DisasterType[]> {
  // The only real taxonomy here (taxonomy_term/natural_man_hazards) has just
  // 2 flat parent terms ("Natural Hazards", "Man made Hazards") — no
  // description/icon/color/items to back the DisasterType UI. Drupal has no
  // richer content model for this yet, so this stays mock until it does.
  await mockDelay(200);
  return MOCK_DISASTER_TYPES;
}

export async function fetchDosDonts(): Promise<DosDontsItem[]> {
  if (API_CONFIG.USE_MOCK) {
    await mockDelay(400);
    return MOCK_DOS_DONTS;
  }

  const response = await apiGet<DrupalApiResponse<DrupalDosDonts>>(
    `${API_CONFIG.ENDPOINTS.DOS_AND_DONTS}?include=field_details_page,field_image&${QS.published}&page[limit]=10`,
  );
  return response.data.map(n => fromDosDonts(n, response.included));
}

export async function fetchActivities(limit = 5): Promise<ActivityItem[]> {
  if (API_CONFIG.USE_MOCK) {
    await mockDelay(400);
    return MOCK_ACTIVITIES.slice(0, limit);
  }

  const response = await apiGet<DrupalApiResponse<DrupalEvent>>(
    `${API_CONFIG.ENDPOINTS.EVENTS}?include=field_image&${QS.published}&${QS.newestFirst}&page[limit]=${limit}`,
  );
  return response.data.map(n => fromEvent(n, response.included));
}

export async function fetchVideos(limit = 5): Promise<VideoItem[]> {
  if (API_CONFIG.USE_MOCK) {
    await mockDelay(400);
    return MOCK_VIDEOS.slice(0, limit);
  }

  // Ask for more than `limit` because nodes whose body has no playable
  // source get dropped below.
  const response = await apiGet<DrupalApiResponse<DrupalVideo>>(
    `${API_CONFIG.ENDPOINTS.VIDEOS}?include=field_image&${QS.published}&${QS.newestFirst}` +
      `&page[limit]=${Math.max(limit * 2, limit + 10)}`,
  );

  const videos: VideoItem[] = [];
  for (const node of response.data) {
    const url =
      node.attributes.field_video_link?.uri ??
      extractVideoUrl(node.attributes.body?.processed ?? node.attributes.body?.value ?? '');
    if (!url) continue;
    videos.push(fromDrupalVideo(node, url, response.included));
    if (videos.length >= limit) break;
  }
  return videos;
}

function absoluteUrl(src: string): string {
  if (/^https?:\/\//i.test(src)) return src;
  return `${API_CONFIG.BASE_URL}${src.startsWith('/') ? '' : '/'}${src}`;
}

// The partner-organisation logos come from the site's "Government logo"
// block (block_content/basic) — a <ul> of <li><a><img></a><strong>NAME</strong>.
export async function fetchImportantWebsites(): Promise<ImportantWebsite[]> {
  if (API_CONFIG.USE_MOCK) {
    await mockDelay(200);
    return MOCK_IMPORTANT_WEBSITES;
  }

  const response = await apiGet<
    DrupalApiResponse<{
      id: string;
      attributes: { info?: string; body?: { value?: string; processed?: string } | null };
    }>
  >(`${API_CONFIG.ENDPOINTS.BLOCKS}?page[limit]=50`);

  const block = response.data.find(b => /government\s*logo/i.test(b.attributes.info ?? ''));
  const html = block?.attributes.body?.processed ?? block?.attributes.body?.value ?? '';
  if (!html) return MOCK_IMPORTANT_WEBSITES;

  const sites: ImportantWebsite[] = [];
  const seen = new Set<string>();

  for (const item of findElements(parseHtml(html), 'li')) {
    const url = findElements([item], 'a')[0]?.attrs.href;
    if (!url || seen.has(url)) continue;

    const image = findElements([item], 'img')[0];
    const name =
      findElements([item], 'strong').map(textContent).join(' ').trim() ||
      image?.attrs.alt?.trim() ||
      '';
    if (!name) continue;

    seen.add(url);
    sites.push({
      id: url,
      name,
      url: absoluteUrl(url),
      logoUrl: image?.attrs.src ? absoluteUrl(image.attrs.src) : null,
    });
  }

  // Never leave the section empty if the block markup changes shape.
  return sites.length ? sites : MOCK_IMPORTANT_WEBSITES;
}
