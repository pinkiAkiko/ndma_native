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

export interface BannerSlide {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string | null;
  linkUrl: string | null;
  backgroundColor: string;
}
