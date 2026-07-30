// Drupal JSON:API response shapes for the NDMA site (https://ndma.gov.in).
// Field names verified against the live API — update when the Drupal schema changes.

import { API_CONFIG } from '@/constants/api';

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
    promote: boolean;
    sticky: boolean;
  };
  relationships: DrupalNodeBase['relationships'] & {
    field_image?: DrupalRelationship;
    field_tags?: DrupalRelationship;
  };
}

// ── node--what_s_new ──────────────────────────────────────────────────────
// No image field exists on this bundle — field_whats_new_file_upload is a
// document attachment, not a thumbnail.

export interface DrupalWhatsNew extends DrupalNodeBase {
  type: "node--what_s_new";
  attributes: DrupalNodeBase['attributes'] & {
    field_text_field?: DrupalTextField;
    field_what_new_link?: { uri: string; title: string } | null;
  };
  relationships: DrupalNodeBase['relationships'] & {
    field_whats_new_file_upload?: DrupalRelationship;
  };
}

// ── node--banner ──────────────────────────────────────────────────────────
// Only body + a direct file image field exist — no subtitle/link/color/category.

export interface DrupalBanner extends DrupalNodeBase {
  type: 'node--banner';
  attributes: DrupalNodeBase['attributes'] & {
    body?: DrupalTextField;
  };
  relationships: DrupalNodeBase['relationships'] & {
    field_banner_image?: DrupalRelationship;
  };
}

// ── node--vidoe_ndma (note intentional Drupal typo) ───────────────────────
// No duration/views fields exist on this bundle.

export interface DrupalVideo extends DrupalNodeBase {
  type: 'node--vidoe_ndma';
  attributes: DrupalNodeBase['attributes'] & {
    body?: DrupalTextField;
    field_video_link?: { uri: string; title: string } | null;
  };
  relationships: DrupalNodeBase['relationships'] & {
    field_image?: DrupalRelationship;
  };
}

// ── node--natural_hazards ────────────────────────────────────────────────
// Thin bundle: only a link + a boolean flag — no body/image/summary field.

export interface DrupalNaturalHazard extends DrupalNodeBase {
  type: 'node--natural_hazards';
  attributes: DrupalNodeBase['attributes'] & {
    field_hazard_link?: { uri: string; title: string } | null;
    field_natural_hazards?: boolean;
  };
}

// ── node--do_s_and_don_ts ────────────────────────────────────────────────
// The Do's/Don'ts text itself lives on the linked field_details_page node's
// body (as <ul><li> HTML), not on separate field_dos/field_donts fields.

export interface DrupalDosDonts extends DrupalNodeBase {
  type: "node--do_s_and_don_ts";
  attributes: DrupalNodeBase['attributes'] & {
    body?: DrupalTextField;
  };
  relationships: DrupalNodeBase['relationships'] & {
    field_details_page?: DrupalRelationship;
    field_image?: DrupalRelationship;
  };
}

// ── node--event ───────────────────────────────────────────────────────────
// Only base fields + an image exist — no date/location/category field.

export interface DrupalEvent extends DrupalNodeBase {
  type: 'node--event';
  relationships: DrupalNodeBase['relationships'] & {
    field_image?: DrupalRelationship;
  };
}

// ── node--tender / node--job ──────────────────────────────────────────────

export interface DrupalTender extends DrupalNodeBase {
  type: 'node--tender';
  attributes: DrupalNodeBase['attributes'] & {
    body?: DrupalTextField;
    field_issue_date?: string;
    field_last_date?: string;
  };
  relationships: DrupalNodeBase['relationships'] & {
    field_tender_document?: DrupalRelationship;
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

  const targetId = Array.isArray(rel.data)
    ? (rel.data[0] as DrupalRelationshipItem)?.id
    : (rel.data as DrupalRelationshipItem)?.id;
  if (!targetId) return null;

  const target = included.find(i => i.id === targetId);
  if (!target) return null;

  // Most NDMA content fields (field_banner_image, field_image on
  // do_s_and_don_ts/vidoe_ndma/event/article) reference file--file directly.
  let file: DrupalFile | undefined;
  if (target.type === 'file--file') {
    file = target as unknown as DrupalFile;
  } else {
    // Otherwise it's a media--image entity — hop through field_media_image.
    const media = target as unknown as DrupalMediaImage;
    const fileRel = media.relationships?.field_media_image as DrupalRelationship | undefined;
    const fileId = fileRel?.data
      ? Array.isArray(fileRel.data)
        ? (fileRel.data[0] as DrupalRelationshipItem)?.id
        : (fileRel.data as DrupalRelationshipItem)?.id
      : null;
    if (!fileId) return null;
    file = included.find(i => i.id === fileId) as DrupalFile | undefined;
  }

  const url = file?.attributes?.uri?.url;
  if (!url) return null;

  // Drupal sometimes returns a root-relative URL (/sites/default/files/...)
  return url.startsWith('http') ? url : `${API_CONFIG.BASE_URL}${url}`;
}

// Document fields (PDF attachments, tender/job files) reference file--file
// entities exactly like the image fields above, so the same resolution works.
export const resolveFileUrl = resolveImageUrl;
