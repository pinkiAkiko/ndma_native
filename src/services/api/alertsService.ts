import { XMLParser } from 'fast-xml-parser';
import { API_CONFIG } from '@/constants/api';
import type { Alert, AlertSeverity } from '@/types/alerts';
import { MOCK_ALERTS } from '@/services/mock/alerts.mock';
import { mockDelay } from './client';

// Alerts come from the Sachet CAP/RSS feed — a plain RSS 2.0 document, not
// Drupal JSON:API. There is no severity/state/district field in this feed
// (that detail lives behind a per-alert CAP XML link this list view doesn't
// fetch); severity is inferred from keywords in the title as a best effort.
interface SachetRssItem {
  title?: string;
  description?: string;
  category?: string;
  link?: string;
  guid?: { '#text'?: string | number } | string | number;
  pubDate?: string;
}

const parser = new XMLParser({ ignoreAttributes: false });

function inferSeverity(title: string): AlertSeverity {
  const t = title.toLowerCase();
  if (/\bextreme\b/.test(t)) return 'Extreme';
  if (/\bsevere\b/.test(t)) return 'Severe';
  if (/\bmoderate\b/.test(t)) return 'Moderate';
  if (/\bminor\b/.test(t)) return 'Minor';
  return 'Unknown';
}

function transformSachetItem(item: SachetRssItem, index: number): Alert {
  const title = item.title ?? 'Untitled Alert';
  const guid = typeof item.guid === 'object' ? item.guid?.['#text'] : item.guid;
  return {
    id: guid !== undefined ? String(guid) : `alert-${index}`,
    title,
    description: item.description || title,
    link: item.link ?? API_CONFIG.ENDPOINTS.ALERTS_RSS,
    pubDate: item.pubDate ?? new Date(0).toISOString(),
    category: item.category ?? 'Alert',
    severity: inferSeverity(title),
  };
}

export async function fetchAlerts(): Promise<Alert[]> {
  if (API_CONFIG.USE_MOCK) {
    await mockDelay();
    return MOCK_ALERTS;
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.TIMEOUT);
  let xml: string;
  try {
    const response = await fetch(API_CONFIG.ENDPOINTS.ALERTS_RSS, { signal: controller.signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    xml = await response.text();
  } finally {
    clearTimeout(timeoutId);
  }

  const parsed = parser.parse(xml);
  const items: SachetRssItem[] = parsed?.rss?.channel?.item ?? [];
  const list = Array.isArray(items) ? items : [items];
  return list.filter(Boolean).map(transformSachetItem);
}
