// Drupal JSON:API response shapes for the NDMA site (https://ndma.gov.in).
// Field names verified against the live API — update when the Drupal schema changes.

export interface DrupalApiResponse<T> {
  data: T[];
  meta: { count: number };
  links: {
    self?: { href: string };
    next?: { href: string };
    prev?: { href: string };
  };
  included?: DrupalIncluded[];
}

export interface DrupalSingleResponse<T> {
  data: T;
  included?: DrupalIncluded[];
}

export interface DrupalIncluded {
  type: string;
  id: string;
  attributes: Record<string, unknown>;
  relationships?: Record<string, unknown>;
}

export interface DrupalRelationshipItem {
  type: string;
  id: string;
  meta?: Record<string, unknown>;
}

export interface DrupalRelationship {
  data: DrupalRelationshipItem | DrupalRelationshipItem[] | null;
  links?: { related?: { href: string } };
}

export interface DrupalTextField {
  value: string;
  format: string;
  processed: string;
  summary?: string;
}

// ── Base node ────────────────────────────────────────────────────────────────

export interface DrupalNodeBase {
  type: string;
  id: string;
  attributes: {
    title: string;
    status: boolean;
    created: string;
    changed: string;
    langcode: string;
    path?: { alias: string | null; pid: number; langcode: string };
  };
  relationships: Record<string, DrupalRelationship>;
}

// ── node--article ─────────────────────────────────────────────────────────

export interface DrupalArticle extends DrupalNodeBase {
  type: 'node--article';
  attributes: DrupalNodeBase['attributes'] & {
    body: DrupalTextField;
    field_summary?: string;
    promote: boolean;
    sticky: boolean;
  };
}

// ── node--what_s_new ──────────────────────────────────────────────────────

export interface DrupalWhatsNew extends DrupalNodeBase {
  type: "node--what_s_new";
  attributes: DrupalNodeBase['attributes'] & {
    body?: DrupalTextField;
    field_description?: DrupalTextField;
    field_date?: string;
    field_category?: string;
  };
}

// ── node--banner ──────────────────────────────────────────────────────────

export interface DrupalBanner extends DrupalNodeBase {
  type: 'node--banner';
  attributes: DrupalNodeBase['attributes'] & {
    field_subtitle?: string;
    field_description?: DrupalTextField;
    field_link?: { uri: string; title: string };
    field_category?: string;
    field_bg_color?: string;
  };
}

// ── node--vidoe_ndma (note intentional Drupal typo) ───────────────────────

export interface DrupalVideo extends DrupalNodeBase {
  type: 'node--vidoe_ndma';
  attributes: DrupalNodeBase['attributes'] & {
    body?: DrupalTextField;
    field_video_url?: { uri: string; title: string };
    field_duration?: string;
    field_views_count?: string;
  };
}

// ── node--natural_hazards ────────────────────────────────────────────────

export interface DrupalNaturalHazard extends DrupalNodeBase {
  type: 'node--natural_hazards';
  attributes: DrupalNodeBase['attributes'] & {
    body?: DrupalTextField;
    field_hazard_type?: string;
    field_summary?: string;
  };
}

// ── node--do_s_and_don_ts ────────────────────────────────────────────────

export interface DrupalDosDonts extends DrupalNodeBase {
  type: "node--do_s_and_don_ts";
  attributes: DrupalNodeBase['attributes'] & {
    body?: DrupalTextField;
    field_dos?: DrupalTextField;
    field_donts?: DrupalTextField;
    field_hazard_category?: string;
  };
}

// ── node--event ───────────────────────────────────────────────────────────

export interface DrupalEvent extends DrupalNodeBase {
  type: 'node--event';
  attributes: DrupalNodeBase['attributes'] & {
    body?: DrupalTextField;
    field_date?: string;
    field_event_date?: string;
    field_location?: string;
    field_category?: string;
  };
}

// ── node--tender / node--job ──────────────────────────────────────────────

export interface DrupalTender extends DrupalNodeBase {
  type: 'node--tender';
  attributes: DrupalNodeBase['attributes'] & {
    body?: DrupalTextField;
    field_last_date?: string;
    field_document?: { uri: string; title: string };
  };
}

// ── media--image (in included[]) ─────────────────────────────────────────

export interface DrupalMediaImage {
  type: 'media--image';
  id: string;
  attributes: { name: string; status: boolean; created: string };
  relationships: {
    field_media_image: DrupalRelationship;
    thumbnail?: DrupalRelationship;
  };
}

// ── file--file (in included[]) ────────────────────────────────────────────

export interface DrupalFile {
  type: 'file--file';
  id: string;
  attributes: {
    filename: string;
    uri: { value: string; url: string };
    filemime: string;
    filesize: number;
    status: boolean;
    created: string;
  };
}

// ── Helper: resolve an image URL from a node + its included entities ──────

export function resolveImageUrl(
  node: DrupalNodeBase,
  included: DrupalIncluded[] = [],
  imageField = 'field_image',
): string | null {
  const rel = node.relationships[imageField];
  if (!rel?.data) return null;

  const mediaId = Array.isArray(rel.data)
    ? (rel.data[0] as DrupalRelationshipItem)?.id
    : (rel.data as DrupalRelationshipItem)?.id;
  if (!mediaId) return null;

  // Find the media entity in included
  const media = included.find(i => i.id === mediaId) as DrupalMediaImage | undefined;
  if (!media) return null;

  // Resolve the file from the media's field_media_image relationship
  const fileRel = media.relationships?.field_media_image as DrupalRelationship | undefined;
  const fileId = fileRel?.data
    ? Array.isArray(fileRel.data)
      ? (fileRel.data[0] as DrupalRelationshipItem)?.id
      : (fileRel.data as DrupalRelationshipItem)?.id
    : null;
  if (!fileId) return null;

  const file = included.find(i => i.id === fileId) as DrupalFile | undefined;
  const url = file?.attributes?.uri?.url;
  if (!url) return null;

  // Drupal sometimes returns a root-relative URL (/sites/default/files/...)
  return url.startsWith('http') ? url : `https://ndma.gov.in${url}`;
}
