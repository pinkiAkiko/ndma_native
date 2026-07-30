export interface PaginationMeta {
  page: number;
  perPage: number;
  total: number;
  hasNext: boolean;
}

export type Language = 'en' | 'hi';
export type FontSize = 'small' | 'normal' | 'large';

export interface AppSettings {
  language: Language;
  fontSize: FontSize;
}

export interface BannerLink {
  label: string;
  /** Site-relative NDMA path — opened in-app by the /page viewer. */
  path: string;
}

export interface BannerSlide {
  id: string;
  /** Short index above the headline (e.g. the PM agenda point number). */
  eyebrow?: string | null;
  title: string;
  subtitle: string;
  imageUrl: string | null;
  backgroundColor: string;
  /** Per-slide CTAs from the banner body; empty when the slide has none. */
  links?: BannerLink[];
}
