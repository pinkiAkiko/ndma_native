// API configuration — NDMA Drupal JSON:API endpoints (live: https://ndma.gov.in)
// To use the real API: set EXPO_PUBLIC_USE_MOCK=false in .env
// All paths are relative to BASE_URL so staging URLs can be swapped with one variable.

export const API_CONFIG = {
  BASE_URL: process.env.EXPO_PUBLIC_API_URL ?? 'https://ndma.gov.in',
  USE_MOCK: process.env.EXPO_PUBLIC_USE_MOCK !== 'false',
  TIMEOUT: 15_000,
  PAGE_SIZE: 10,

  // ── JSON:API node endpoints ──────────────────────────────────────────────
  ENDPOINTS: {
    // Content
    PAGES:          '/jsonapi/node/page',
    ARTICLES:       '/jsonapi/node/article',
    WHATS_NEW:      '/jsonapi/node/what_s_new',
    EVENTS:         '/jsonapi/node/event',
    TENDERS:        '/jsonapi/node/tender',
    JOBS:           '/jsonapi/node/job',
    BANNERS:        '/jsonapi/node/banner',
    VIDEOS:         '/jsonapi/node/vidoe_ndma',   // ← intentional Drupal typo
    NATURAL_HAZARDS:'/jsonapi/node/natural_hazards',
    COVID19:        '/jsonapi/node/covid19',
    DOS_AND_DONTS:  '/jsonapi/node/do_s_and_don_ts',

    // Media
    MEDIA_IMAGE:    '/jsonapi/media/image',
    MEDIA_VIDEO:    '/jsonapi/media/video',
    MEDIA_DOCUMENT: '/jsonapi/media/document',

    // Taxonomies
    TAX_JOBS:       '/jsonapi/taxonomy_term/jobs',
    TAX_HAZARDS:    '/jsonapi/taxonomy_term/natural_man_hazards',
    TAX_TAGS:       '/jsonapi/taxonomy_term/tags',

    // Blocks
    BLOCKS:         '/jsonapi/block_content/basic',

    // Contact form (Drupal core Contact module, machine name "feedback")
    CONTACT_SUBMIT: '/jsonapi/contact_message/feedback',
    CSRF_TOKEN:     '/session/token',

    // External RSS (always live — not behind the mock flag)
    ALERTS_RSS:     'https://sachet.ndma.gov.in/cap_public_website/rss/rss_india.xml',
  },

  DRUPAL_JSONAPI_HEADERS: {
    Accept: 'application/vnd.api+json',
    'Content-Type': 'application/vnd.api+json',
  },
} as const;

// Common JSON:API query helpers
export const QS = {
  // Include related entities so images are resolved in one request
  withImage:   '?include=field_image',
  // Pagination
  page: (limit: number, offset = 0) =>
    `?page[limit]=${limit}&page[offset]=${offset}`,
  // Status filter (published only)
  published:   'filter[status]=1',
  // Sort by newest
  newestFirst: 'sort=-created',
};
