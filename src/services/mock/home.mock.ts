import type { BannerSlide } from '@/types/common';
import { NDMA_COLORS } from '@/constants/theme';

export const MOCK_BANNERS: BannerSlide[] = [
  {
    id: 'banner-001',
    title: 'National Disaster Management Authority',
    subtitle: 'Preparing India for a Safer Tomorrow',
    imageUrl: null,
    linkUrl: null,
    backgroundColor: NDMA_COLORS.primary,
  },
  {
    id: 'banner-002',
    title: 'Aapda Mitra Programme',
    subtitle: 'Training 1 Lakh Community Volunteers for Disaster Response',
    imageUrl: null,
    linkUrl: null,
    backgroundColor: NDMA_COLORS.secondary,
  },
  {
    id: 'banner-003',
    title: 'Sendai Framework',
    subtitle: "India's Commitment to Global Disaster Risk Reduction 2015–2030",
    imageUrl: null,
    linkUrl: null,
    backgroundColor: NDMA_COLORS.teal,
  },
  {
    id: 'banner-004',
    title: 'Coalition for Disaster Resilient Infrastructure',
    subtitle: 'Building Resilient Infrastructure to Withstand Natural Disasters',
    imageUrl: null,
    linkUrl: null,
    backgroundColor: '#1a5276',
  },
];
