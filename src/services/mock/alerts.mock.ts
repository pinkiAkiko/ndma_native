import type { Alert } from '@/types/alerts';

// Mirrors the shape returned by the live /api/alerts Drupal endpoint (or RSS-to-JSON transform).
// When USE_MOCK is false, alertsService.ts will fetch from the real endpoint instead.
export const MOCK_ALERTS: Alert[] = [
  {
    id: 'alert-001',
    title: 'IMD Orange Alert: Heavy Rainfall in Maharashtra',
    description:
      'Heavy to very heavy rainfall expected in Konkan and Ghat areas over the next 48 hours. Citizens advised to stay indoors and avoid low-lying areas.',
    link: 'https://sachet.ndma.gov.in/',
    pubDate: '2024-06-15T08:00:00+05:30',
    category: 'Met',
    severity: 'Severe',
    state: 'Maharashtra',
  },
  {
    id: 'alert-002',
    title: 'Flood Warning: Godavari River at High Flood Level',
    description:
      'Godavari river is flowing above the High Flood Level at Rajahmundry. Evacuation advisories issued for low-lying areas. NDRF teams deployed.',
    link: 'https://sachet.ndma.gov.in/',
    pubDate: '2024-06-15T06:30:00+05:30',
    category: 'Flood',
    severity: 'Extreme',
    state: 'Andhra Pradesh',
    district: 'East Godavari',
  },
  {
    id: 'alert-003',
    title: 'Cyclone Watch: Bay of Bengal',
    description:
      'Low pressure area over Bay of Bengal likely to intensify into a cyclonic storm in the next 48 hours. Coastal districts of Odisha on alert.',
    link: 'https://sachet.ndma.gov.in/',
    pubDate: '2024-06-14T20:00:00+05:30',
    category: 'Cyclone',
    severity: 'Moderate',
    state: 'Odisha',
  },
  {
    id: 'alert-004',
    title: 'Severe Heat Wave Alert: Rajasthan and Gujarat',
    description:
      'Severe heat wave conditions likely in Rajasthan and Gujarat. Maximum temperatures expected to reach 46–48°C. Avoid outdoor activity between 11 AM and 4 PM.',
    link: 'https://sachet.ndma.gov.in/',
    pubDate: '2024-06-14T10:00:00+05:30',
    category: 'Heat Wave',
    severity: 'Severe',
    state: 'Rajasthan',
  },
  {
    id: 'alert-005',
    title: 'Landslide Warning: Hilly Districts of Uttarakhand',
    description:
      'Heavy rainfall may trigger landslides and flash floods in the hilly districts of Uttarakhand. Travellers advised to avoid mountain roads.',
    link: 'https://sachet.ndma.gov.in/',
    pubDate: '2024-06-14T07:00:00+05:30',
    category: 'Landslide',
    severity: 'Moderate',
    state: 'Uttarakhand',
  },
  {
    id: 'alert-006',
    title: 'Thunderstorm Warning: Eastern India',
    description:
      'Isolated thunderstorms with lightning and gusty winds (40–50 kmph) likely over Jharkhand, West Bengal, and Bihar.',
    link: 'https://sachet.ndma.gov.in/',
    pubDate: '2024-06-13T16:00:00+05:30',
    category: 'Thunderstorm',
    severity: 'Minor',
    state: 'Jharkhand',
  },
];
