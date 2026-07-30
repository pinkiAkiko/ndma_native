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
  /** Set when the resource is a Drupal page the app renders natively via /page. */
  pagePath?: string | null;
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

// The real Drupal content (a single linked page body per hazard) is one
// combined list of safety tips — it isn't split into separate Do's/Don'ts.
export interface DosDontsItem {
  id: string;
  title: string;
  imageUrl: string | null;
  tips: string[];
}

export interface ActivityItem {
  id: string;
  title: string;
  imageUrl: string | null;
  date: string;
  category?: string;
}

// node--vidoe_ndma has no duration/views-count field.
export interface VideoItem {
  id: string;
  title: string;
  thumbnailUrl: string | null;
  videoUrl: string;
}

export interface ImportantWebsite {
  id: string;
  name: string;
  url: string;
  logoUrl: string | null;
}
