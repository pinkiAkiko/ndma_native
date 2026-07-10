import type { Language } from './common';

export type ResourceCategory = 'Guidelines' | 'Reports' | 'Policies' | 'Publications' | 'SOP' | 'Other';
export type ResourceFileType = 'pdf' | 'video' | 'link' | 'image' | 'doc';

export interface Resource {
  id: string;
  title: string;
  description: string;
  fileUrl: string | null;
  imageUrl: string | null;
  type: ResourceFileType;
  category: ResourceCategory;
  fileSize?: string;
  createdAt: string;
  language: Language;
}

export type DisasterSlug = 'natural' | 'manmade' | 'sdmas' | 'global';

export interface DisasterType {
  id: string;
  title: string;
  slug: DisasterSlug;
  imageUrl: string | null;
  description: string;
  items: string[];
  accentColor: string;
}

export interface DosDontsItem {
  id: string;
  title: string;
  imageUrl: string | null;
  dos: string[];
  donts: string[];
}

export interface ActivityItem {
  id: string;
  title: string;
  imageUrl: string | null;
  date: string;
  category?: string;
}

export interface VideoItem {
  id: string;
  title: string;
  thumbnailUrl: string | null;
  videoUrl: string;
  duration: string;
  views?: string;
}

export interface ImportantWebsite {
  id: string;
  name: string;
  url: string;
  logoUrl: string | null;
}
