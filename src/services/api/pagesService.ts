import { API_CONFIG } from '@/constants/api';
import type { BannerSlide } from '@/types/common';
import type { DrupalApiResponse, DrupalBanner } from '@/types/drupal';
import { resolveImageUrl } from '@/types/drupal';
import { MOCK_BANNERS } from '@/services/mock/home.mock';
import { NDMA_COLORS } from '@/constants/theme';
import { apiGet, mockDelay } from './client';

function fromBanner(
  node: DrupalBanner,
  included: DrupalApiResponse<DrupalBanner>['included'] = [],
): BannerSlide {
  return {
    id: node.id,
    title: node.attributes.title,
    subtitle: node.attributes.field_subtitle
      ?? node.attributes.field_description?.processed?.replace(/<[^>]*>/g, '') ?? '',
    imageUrl: resolveImageUrl(node, included),
    linkUrl: node.attributes.field_link?.uri ?? null,
    backgroundColor: node.attributes.field_bg_color ?? NDMA_COLORS.primary,
  };
}

export async function fetchHomeBanners(): Promise<BannerSlide[]> {
  if (API_CONFIG.USE_MOCK) {
    await mockDelay(300);
    return MOCK_BANNERS;
  }

  const response = await apiGet<DrupalApiResponse<DrupalBanner>>(
    `${API_CONFIG.ENDPOINTS.BANNERS}?include=field_image&filter[status]=1&sort=-created&page[limit]=6`,
  );
  return response.data.map(n => fromBanner(n, response.included));
}

export async function fetchPageByAlias(
  alias: string,
): Promise<{ title: string; body: string } | null> {
  if (API_CONFIG.USE_MOCK) return null;

  const response = await apiGet<{
    data: Array<{ attributes: { title: string; body: { processed: string } } }>;
  }>(
    `${API_CONFIG.ENDPOINTS.PAGES}?filter[path.alias]=${encodeURIComponent(alias)}&filter[status]=1`,
  );
  const node = response.data[0];
  if (!node) return null;
  return { title: node.attributes.title, body: node.attributes.body.processed };
}
