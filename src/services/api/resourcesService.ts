import { API_CONFIG, QS } from '@/constants/api';
import type {
  Resource, DisasterType, DosDontsItem,
  ActivityItem, VideoItem, ImportantWebsite,
} from '@/types/resources';
import type {
  DrupalApiResponse, DrupalNaturalHazard, DrupalDosDonts, DrupalVideo,
} from '@/types/drupal';
import { resolveImageUrl } from '@/types/drupal';
import {
  MOCK_RESOURCES, MOCK_DISASTER_TYPES, MOCK_DOS_DONTS,
  MOCK_ACTIVITIES, MOCK_VIDEOS, MOCK_IMPORTANT_WEBSITES,
} from '@/services/mock/resources.mock';
import { stripHtml } from '@/utils/html';
import { apiGet, mockDelay } from './client';

// ── Transformers ─────────────────────────────────────────────────────────────

function fromNaturalHazard(
  node: DrupalNaturalHazard,
  included: DrupalApiResponse<DrupalNaturalHazard>['included'] = [],
): Resource {
  return {
    id: node.id,
    title: node.attributes.title,
    description: stripHtml(node.attributes.body?.processed ?? node.attributes.field_summary ?? ''),
    fileUrl: null,
    imageUrl: resolveImageUrl(node, included),
    type: 'link',
    category: 'Guidelines',
    createdAt: node.attributes.created,
    language: node.attributes.langcode === 'hi' ? 'hi' : 'en',
  };
}

function fromDosDonts(node: DrupalDosDonts): DosDontsItem {
  const dosHtml = node.attributes.field_dos?.processed ?? '';
  const dontsHtml = node.attributes.field_donts?.processed ?? '';

  // Extract list items from HTML <li> tags
  const extractList = (html: string) =>
    [...html.matchAll(/<li[^>]*>(.*?)<\/li>/gs)]
      .map(m => stripHtml(m[1]).trim())
      .filter(Boolean);

  return {
    id: node.id,
    title: node.attributes.title,
    imageUrl: null,
    dos: extractList(dosHtml).length ? extractList(dosHtml) : [stripHtml(dosHtml)],
    donts: extractList(dontsHtml).length ? extractList(dontsHtml) : [stripHtml(dontsHtml)],
  };
}

function fromDrupalVideo(
  node: DrupalVideo,
  included: DrupalApiResponse<DrupalVideo>['included'] = [],
): VideoItem {
  return {
    id: node.id,
    title: node.attributes.title,
    thumbnailUrl: resolveImageUrl(node, included),
    videoUrl: node.attributes.field_video_url?.uri
      ?? 'https://www.youtube.com/@ndmaindiagoi/playlists',
    duration: node.attributes.field_duration ?? '—',
    views: node.attributes.field_views_count,
  };
}

// ── Public API ────────────────────────────────────────────────────────────────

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

  // Natural hazards is the closest "resources" endpoint with content
  const offset = (page - 1) * perPage;
  const response = await apiGet<DrupalApiResponse<DrupalNaturalHazard>>(
    `${API_CONFIG.ENDPOINTS.NATURAL_HAZARDS}?include=field_image&${QS.published}&${QS.newestFirst}&page[limit]=${perPage}&page[offset]=${offset}`,
  );
  return response.data.map(n => fromNaturalHazard(n, response.included));
}

export async function fetchResourceById(id: string): Promise<Resource | null> {
  if (API_CONFIG.USE_MOCK) {
    await mockDelay(400);
    return MOCK_RESOURCES.find(r => r.id === id) ?? null;
  }
  const response = await apiGet<{ data: DrupalNaturalHazard; included?: DrupalApiResponse<DrupalNaturalHazard>['included'] }>(
    `${API_CONFIG.ENDPOINTS.NATURAL_HAZARDS}/${id}?include=field_image`,
  );
  return fromNaturalHazard(response.data, response.included);
}

export async function fetchDisasterTypes(): Promise<DisasterType[]> {
  // Disaster types are static categories — mock even in live mode
  await mockDelay(200);
  return MOCK_DISASTER_TYPES;
}

export async function fetchDosDonts(): Promise<DosDontsItem[]> {
  if (API_CONFIG.USE_MOCK) {
    await mockDelay(400);
    return MOCK_DOS_DONTS;
  }

  const response = await apiGet<DrupalApiResponse<DrupalDosDonts>>(
    `${API_CONFIG.ENDPOINTS.DOS_AND_DONTS}?${QS.published}&page[limit]=10`,
  );
  return response.data.map(fromDosDonts);
}

export async function fetchActivities(limit = 5): Promise<ActivityItem[]> {
  // Events endpoint will serve as activities
  if (API_CONFIG.USE_MOCK) {
    await mockDelay(400);
    return MOCK_ACTIVITIES.slice(0, limit);
  }
  // TODO: map from node/event when field names are confirmed
  return MOCK_ACTIVITIES.slice(0, limit);
}

export async function fetchVideos(limit = 5): Promise<VideoItem[]> {
  if (API_CONFIG.USE_MOCK) {
    await mockDelay(400);
    return MOCK_VIDEOS.slice(0, limit);
  }

  const response = await apiGet<DrupalApiResponse<DrupalVideo>>(
    `${API_CONFIG.ENDPOINTS.VIDEOS}?include=field_image&${QS.published}&${QS.newestFirst}&page[limit]=${limit}`,
  );
  return response.data.map(n => fromDrupalVideo(n, response.included));
}

export async function fetchImportantWebsites(): Promise<ImportantWebsite[]> {
  // Static list — not yet exposed via JSON:API
  await mockDelay(200);
  return MOCK_IMPORTANT_WEBSITES;
}
