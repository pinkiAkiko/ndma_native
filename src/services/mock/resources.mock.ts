import type { Resource, DisasterType, DosDontsItem, ActivityItem, VideoItem, ImportantWebsite } from '@/types/resources';

export const MOCK_RESOURCES: Resource[] = [
  {
    id: 'res-001',
    title: 'National Disaster Management Plan 2019',
    description:
      'The National DM Plan provides the framework and roadmap for disaster risk reduction and management across all phases in India.',
    fileUrl: 'https://ndma.gov.in/sites/default/files/PDF/ndmp-2019.pdf',
    imageUrl: null,
    type: 'pdf',
    category: 'Policies',
    fileSize: '4.2 MB',
    createdAt: '2024-01-15T00:00:00+05:30',
    language: 'en',
  },
  {
    id: 'res-002',
    title: 'Guidelines for Flood Management',
    description:
      'Comprehensive guidelines covering pre-flood preparedness, flood response operations, and post-flood recovery including structural and non-structural measures.',
    fileUrl: 'https://ndma.gov.in/sites/default/files/PDF/guidelines-flood.pdf',
    imageUrl: null,
    type: 'pdf',
    category: 'Guidelines',
    fileSize: '2.8 MB',
    createdAt: '2024-02-10T00:00:00+05:30',
    language: 'en',
  },
  {
    id: 'res-003',
    title: 'Guidelines on Minimum Standards of Relief',
    description:
      'Standards that define the minimum relief entitlements to be provided to disaster-affected families during the relief phase.',
    fileUrl: 'https://ndma.gov.in/sites/default/files/PDF/guidelines-minimum-relief.pdf',
    imageUrl: null,
    type: 'pdf',
    category: 'Guidelines',
    fileSize: '1.5 MB',
    createdAt: '2024-03-01T00:00:00+05:30',
    language: 'en',
  },
  {
    id: 'res-004',
    title: 'Annual Report 2022–23',
    description:
      'NDMA Annual Report covering disaster management activities, policy developments, capacity building, and financial achievements for 2022–23.',
    fileUrl: 'https://ndma.gov.in/sites/default/files/PDF/annual-report-2022-23.pdf',
    imageUrl: null,
    type: 'pdf',
    category: 'Reports',
    fileSize: '8.5 MB',
    createdAt: '2024-04-15T00:00:00+05:30',
    language: 'en',
  },
  {
    id: 'res-005',
    title: 'National Guidelines on Earthquake Risk Mitigation',
    description:
      'Detailed guidelines for earthquake-resistant construction, community preparedness, and institutional response mechanisms for seismic events.',
    fileUrl: 'https://ndma.gov.in/sites/default/files/PDF/guidelines-earthquake.pdf',
    imageUrl: null,
    type: 'pdf',
    category: 'Guidelines',
    fileSize: '3.1 MB',
    createdAt: '2023-11-20T00:00:00+05:30',
    language: 'en',
  },
  {
    id: 'res-006',
    title: 'SOP for NDRF Rescue Operations',
    description:
      'Standard Operating Procedures for NDRF teams during search, rescue, and relief operations across different disaster scenarios.',
    fileUrl: 'https://ndma.gov.in/sites/default/files/PDF/sop-ndrf.pdf',
    imageUrl: null,
    type: 'pdf',
    category: 'SOP',
    fileSize: '2.2 MB',
    createdAt: '2023-09-01T00:00:00+05:30',
    language: 'en',
  },
];

export const MOCK_DISASTER_TYPES: DisasterType[] = [
  {
    id: 'disaster-natural',
    title: 'Natural Hazards',
    slug: 'natural',
    imageUrl: null,
    description:
      'Natural hazards are naturally occurring physical phenomena that pose a risk to human life, property, and the environment. India faces a wide range of natural hazards due to its diverse geography.',
    items: [
      'Earthquakes',
      'Floods',
      'Cyclones',
      'Tsunamis',
      'Drought',
      'Landslides',
      'Avalanches',
      'Heat Waves',
      'Cold Waves',
      'Lightning',
      'Cloudbursts',
      'Glacial Lake Outburst Floods (GLOFs)',
    ],
    accentColor: '#235789',
  },
  {
    id: 'disaster-manmade',
    title: 'Man Made Hazards',
    slug: 'manmade',
    imageUrl: null,
    description:
      'Man-made disasters result from human action, error, or negligence. They include industrial accidents, infrastructure failures, and intentional events.',
    items: [
      'Chemical & Industrial Disasters',
      'Nuclear & Radiological Disasters',
      'Mine Fires & Explosions',
      'Urban Floods (Infrastructure Failure)',
      'Oil & Chemical Spills',
      'Air Crashes',
      'Stampedes',
      'Building Collapses',
    ],
    accentColor: '#C0392B',
  },
  {
    id: 'disaster-sdmas',
    title: 'SDMAs',
    slug: 'sdmas',
    imageUrl: null,
    description:
      'State Disaster Management Authorities (SDMAs) are constituted under the DM Act 2005. They coordinate disaster management at the state level in close coordination with NDMA.',
    items: [
      'State DM Plans',
      'District DM Plans',
      'Early Warning Dissemination',
      'State Response Forces (SDRF)',
      'Relief & Rehabilitation',
      'Capacity Building',
      'Mock Exercises',
    ],
    accentColor: '#27AE60',
  },
  {
    id: 'disaster-global',
    title: 'Global Initiatives',
    slug: 'global',
    imageUrl: null,
    description:
      "India actively participates in global disaster risk reduction frameworks and bilateral/multilateral cooperation to build resilience worldwide.",
    items: [
      'Sendai Framework (2015–2030)',
      'SAARC DM Centre',
      'ASEAN Cooperation',
      'Coalition for Disaster Resilient Infrastructure (CDRI)',
      'UN-SPIDER Programme',
      'Bilateral DM Agreements',
      'South-South Cooperation',
    ],
    accentColor: '#8E44AD',
  },
];

export const MOCK_DOS_DONTS: DosDontsItem[] = [
  {
    id: 'dd-earthquake',
    title: 'Earthquake',
    imageUrl: null,
    tips: [
      'Drop, Cover, and Hold On under a sturdy desk or table',
      'Move away from windows, bookcases, and heavy furniture',
      'Stay indoors until shaking completely stops',
      'Keep an emergency kit (water, food, torch, first aid) ready',
      'Know the safe spots in every room of your home',
      'Do not run outside during shaking — doorways are not safer',
      'Do not use elevators after an earthquake',
    ],
  },
  {
    id: 'dd-flood',
    title: 'Flood',
    imageUrl: null,
    tips: [
      'Move to higher ground immediately when warned',
      'Listen to official emergency broadcasts',
      'Disconnect all electrical appliances before floodwater enters',
      'Keep important documents in waterproof bags',
      'Do not walk or drive through moving floodwater',
      'Do not touch electrical equipment if wet or standing in water',
      'Do not drink floodwater — it may be contaminated',
    ],
  },
  {
    id: 'dd-cyclone',
    title: 'Cyclone',
    imageUrl: null,
    tips: [
      'Stay indoors in a strong building, away from windows',
      'Evacuate immediately if instructed by authorities',
      'Store sufficient water, food, and medicine for 3 days',
      'Charge all communication devices before the cyclone arrives',
      'Do not go outside during the cyclone, even in the eye',
      'Do not shelter under trees or near loose structures',
      'Do not use phones during lightning — risk of electrocution',
    ],
  },
  {
    id: 'dd-heatwave',
    title: 'Heat Wave',
    imageUrl: null,
    tips: [
      'Drink water every 15–20 minutes even if not thirsty',
      'Stay in shaded/cool areas between 11 AM and 4 PM',
      'Wear light, loose, light-coloured clothing',
      'Check regularly on elderly neighbours and children',
      'Do not leave children or pets in parked vehicles',
      'Do not consume alcohol — it accelerates dehydration',
      'Do not ignore heat stroke symptoms — seek medical help immediately',
    ],
  },
];

export const MOCK_ACTIVITIES: ActivityItem[] = [
  {
    id: 'act-001',
    title: 'National Disaster Management Conference 2024',
    imageUrl: null,
    date: '2024-05-15',
    category: 'Conference',
  },
  {
    id: 'act-002',
    title: 'Community Awareness Drive on Flood Safety — Assam',
    imageUrl: null,
    date: '2024-05-10',
    category: 'Awareness',
  },
  {
    id: 'act-003',
    title: 'NDRF Advanced Rescue Training — Gujarat',
    imageUrl: null,
    date: '2024-04-28',
    category: 'Training',
  },
  {
    id: 'act-004',
    title: 'School Safety Programme — Seismic Zone III States',
    imageUrl: null,
    date: '2024-04-15',
    category: 'Awareness',
  },
  {
    id: 'act-005',
    title: 'Multi-Hazard Mock Exercise — Coastal Districts of Tamil Nadu',
    imageUrl: null,
    date: '2024-03-20',
    category: 'Exercise',
  },
];

export const MOCK_VIDEOS: VideoItem[] = [
  {
    id: 'vid-001',
    title: 'Earthquake Safety — Drop Cover Hold On',
    thumbnailUrl: null,
    videoUrl: 'https://www.youtube.com/@ndmaindiagoi/playlists',
  },
  {
    id: 'vid-002',
    title: 'Flood Preparedness — What You Should Know',
    thumbnailUrl: null,
    videoUrl: 'https://www.youtube.com/@ndmaindiagoi/playlists',
  },
  {
    id: 'vid-003',
    title: 'Cyclone Safety Guidelines',
    thumbnailUrl: null,
    videoUrl: 'https://www.youtube.com/@ndmaindiagoi/playlists',
  },
  {
    id: 'vid-004',
    title: 'NDRF Rescue Operations — Live Footage',
    thumbnailUrl: null,
    videoUrl: 'https://www.youtube.com/@ndmaindiagoi/playlists',
  },
  {
    id: 'vid-005',
    title: 'Heat Wave — Stay Safe This Summer',
    thumbnailUrl: null,
    videoUrl: 'https://www.youtube.com/@ndmaindiagoi/playlists',
  },
];

export const MOCK_IMPORTANT_WEBSITES: ImportantWebsite[] = [
  { id: 'web-001', name: 'IMD', url: 'https://mausam.imd.gov.in', logoUrl: null },
  { id: 'web-002', name: 'CWC', url: 'https://cwc.gov.in', logoUrl: null },
  { id: 'web-003', name: 'NDRF', url: 'https://ndrf.gov.in', logoUrl: null },
  { id: 'web-004', name: 'MHA', url: 'https://mha.gov.in', logoUrl: null },
  { id: 'web-005', name: 'NIDM', url: 'https://nidm.gov.in', logoUrl: null },
  { id: 'web-006', name: 'ISRO', url: 'https://isro.gov.in', logoUrl: null },
  { id: 'web-007', name: 'CDRI', url: 'https://cdri.world', logoUrl: null },
  { id: 'web-008', name: 'Sachet', url: 'https://sachet.ndma.gov.in', logoUrl: null },
];
