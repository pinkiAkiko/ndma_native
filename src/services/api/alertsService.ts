import { API_CONFIG } from '@/constants/api';
import type { Alert } from '@/types/alerts';
import type { DrupalApiResponse } from '@/types/drupal';
import { MOCK_ALERTS } from '@/services/mock/alerts.mock';
import { apiGet, mockDelay } from './client';

// Transform Drupal JSON:API node to our Alert type.
// Implement mapping here once the real endpoint structure is confirmed.
function transformDrupalAlert(raw: unknown): Alert {
  // TODO: map real Drupal fields once /api/alerts is live
  return raw as Alert;
}

export async function fetchAlerts(): Promise<Alert[]> {
  if (API_CONFIG.USE_MOCK) {
    await mockDelay();
    return MOCK_ALERTS;
  }

  const response = await apiGet<DrupalApiResponse<unknown>>(API_CONFIG.ENDPOINTS.ALERTS);
  return response.data.map(transformDrupalAlert);
}
