// Full NDMA site navigation — mirrors the website's primary nav exactly.
// href values that start with "/" are Drupal-relative paths opened in the browser.
// app routes (e.g. "/(tabs)/alerts") navigate within the app.

export interface NavLeaf {
  id: string;
  label: string;
  href: string;
  external?: boolean;   // true → open in system browser
  appRoute?: string;    // set → push this expo-router route instead of opening browser
}

export interface NavSubGroup {
  id: string;
  label: string;
  href?: string;
  children: NavLeaf[];
}

export type NavChild = NavLeaf | NavSubGroup;

export interface NavTopItem {
  id: string;
  label: string;
  href?: string;
  appRoute?: string;    // direct app route (no children)
  children?: NavChild[];
}

const BASE = 'https://ndma.gov.in';

function leaf(id: string, label: string, path: string, appRoute?: string): NavLeaf {
  const external = path.startsWith('http') && !path.startsWith(BASE);
  const href = path.startsWith('http') ? path : `${BASE}${path}`;
  return { id, label, href, external, appRoute };
}

function subGroup(id: string, label: string, children: NavLeaf[]): NavSubGroup {
  return { id, label, children };
}

export const MAIN_NAV: NavTopItem[] = [
  {
    id: 'home',
    label: 'Home',
    appRoute: '/(tabs)',
  },
  {
    id: 'about-us',
    label: 'About Us',
    children: [
      leaf('about-intro',     'Introduction',   '/node/2'),
      subGroup('about-members', 'Members', [
        leaf('member-vatsa',    'Shri Krishna S. Vatsa',      '/shri-krishna-s-vatsa'),
        leaf('member-aswal',    'Dr Dinesh Kumar Aswal',      '/dr-dinesh-kumar-aswal'),
        leaf('member-missal',   'Ms Rita Missal',             '/ms-rita-missal'),
      ]),
      subGroup('about-secretary', 'Secretary', [
        leaf('sec-avhad',       'Nilkanth Avhad, IAS', 'https://ndma.gov.in/nilkanth-avhad-ias-secretary'),
      ]),
      subGroup('about-division', 'Division', [
        leaf('div-policy',      'Policy & Plan',                        '/policy-plan'),
        leaf('div-mitigation',  'Mitigation',                           '/mitigation'),
        leaf('div-ops',         'Operations and Communication Division', '/operations-and-communication-division'),
        leaf('div-cb',          'Capacity Building',                    '/capacity-building'),
        leaf('div-finance',     'Finance',                              '/finance'),
      ]),
      leaf('about-whos-who',   "Who's Who",       '/whos-who'),
      leaf('about-contact',    'Contact Us',      '/contact-us', '/contact'),
    ],
  },
  {
    id: 'governance',
    label: 'Governance',
    children: [
      leaf('gov-dm-act',        'DM Act',                         '/dm-act'),
      leaf('gov-dm-policy',     'National DM Policy',             '/national-dm-policy'),
      leaf('gov-dm-plan',       'National/State DM Plan',         '/nationalstate-dm-plan'),
      leaf('gov-pm-agenda',     "PM's 10 Point Agenda",           '/pms-10-point-agenda'),
      leaf('gov-guidelines',    'NDMA Guidelines',                '/ndma-guidelines'),
      leaf('gov-sfdrr',         'SFDRR',                          'https://ndma.gov.in/sites/default/files/PDF/India-SFDRR-Midterm-Review-Report.pdf', undefined),
      leaf('gov-compendium',    'Compendium of Laws on DM',       'https://ndma.gov.in/sites/default/files/PDF/COMPENDIUM-OF-LAWS-ON-DISASTER-MANAGEMENT.pdf', undefined),
      leaf('gov-dm-templates',  'DM Plan Templates',              '/dm-plan-templates'),
      leaf('gov-sops',          'NDMA SoPs',                      '/ndma-sops'),
      leaf('gov-g20',           'G20',                            '/g20'),
    ],
  },
  {
    id: 'mitigation',
    label: 'Mitigation',
    children: [
      leaf('mit-mrds',          'MRDS',                         '/mrds'),
      leaf('mit-lrms',          'LRMS',                         '/lrms'),
      leaf('mit-frms',          'FRMS',                         '/frms'),
      leaf('mit-nermp',         'NERMP',                        '/nermp'),
      leaf('mit-school',        'School Safety Project',         '/school-safety-project'),
      leaf('mit-glof',          'GLOF',                         'https://mitigation.ndma.gov.in/glof/public/dashboard'),
      leaf('mit-rehab',         'Rehabilitation and Recovery',   '/rehabilitation-and-recovery'),
      leaf('mit-pdna',          'PDNA',                         '/pdna'),
      leaf('mit-ncrmp',         'NCRMP',                        'https://mitigation.ndma.gov.in/ncrmp/'),
      leaf('mit-ndmp',          'NDMP',                         'https://mitigation.ndma.gov.in/login'),
    ],
  },
  {
    id: 'capacity',
    label: 'Capacity Building',
    children: [
      subGroup('cap-policy', 'Policy & Plan Division', [
        leaf('cap-sdma',        'Strengthening of SDMA/DDMA',   '/strengthening-sdmaddma'),
        leaf('cap-npdrr',       'NPDRR',                        '/national-platform-drr'),
        leaf('cap-srdr',        'SRDR',                         '/node/33'),
      ]),
      subGroup('cap-ops', 'Ops & Comm Division', [
        leaf('cap-irs',         'IRS',                          '/irs'),
        leaf('cap-mock',        'Mock Exercises',               '/mock-exercises'),
        leaf('cap-me-report',   'ME Report',                    '/me-report'),
        leaf('cap-it',          'IT & Communication Projects',  '/it-communication-projects'),
      ]),
      subGroup('cap-mit', 'Mitigation Division', [
        leaf('cap-trauma',      'Trauma Care',                  '/trauma-care'),
        leaf('cap-psycho',      'Psychosocial Care',            '/psychosocial-care'),
        leaf('cap-cbrn',        'CBRN Emergencies',             '/node/40'),
      ]),
      subGroup('cap-admin', 'Admin & Coordination Division', [
        leaf('cap-ignou',       'NDMA–IGNOU Pilot Project',     '/ndma-ignou-pilot-project'),
        leaf('cap-aapda',       'Aapda Mitra',                  '/node/42'),
        leaf('cap-lbsnaa',      'LBSNAA',                       '/lbsnaa'),
        leaf('cap-handbook',    'Recruitment Handbook',         'https://ndma.gov.in/sites/default/files/PDF/Jobs/Recruitment_Handbook_Revised_Oct_2025.pdf'),
      ]),
      leaf('cap-workshops',     'Workshops & Conferences',      '/node/30'),
    ],
  },
  {
    id: 'response',
    label: 'Response',
    children: [
      leaf('res-ndrf',          'NDRF',                         'http://www.ndrf.gov.in/'),
      leaf('res-sdrf',          'SDRF',                         '/sdrf'),
      leaf('res-eoc',           'Emergency Operations Center',  '/emergency-operations-center'),
      leaf('res-civil',         'Civil Defence',                'https://dgfscdhg.gov.in/civil-defence'),
      leaf('res-fire',          'Fire Service',                 '/fire-service'),
      leaf('res-hg',            'Home Guards',                  'https://dgfscdhg.gov.in/node/32'),
    ],
  },
  {
    id: 'resources',
    label: 'Resources',
    appRoute: '/resources',
    children: [
      leaf('rsc-annual',        'Annual Reports',               '/annual-reports'),
      leaf('rsc-forest',        'Forest Fire',                  '/proceedings-workshops-regarding-forest-fire'),
      leaf('rsc-reports',       'Reports & Studies',            '/reports-studies'),
      leaf('rsc-samvaad',       'Aapda Samvaad',                '/aapda-samvaad'),
      leaf('rsc-draft',         'Draft Documents',              '/draft-documents'),
      leaf('rsc-flood-atlas',   'Flood Hazard Atlas',           '/flood-hazard-atlases'),
      subGroup('rsc-awareness', 'Awareness', [
        leaf('aw-covid',        'Covid 19',                     '/covid-19'),
        leaf('aw-earthquake',   'Earthquake',                   '/earthquake'),
        leaf('aw-cyclone',      'Cyclone',                      '/cyclone-0'),
        leaf('aw-flood',        'Flood',                        '/flood'),
        leaf('aw-urban-flood',  'Urban Flood',                  '/urban-flood'),
        leaf('aw-heatwave',     'Heatwave',                     '/heatwave'),
        leaf('aw-lightning',    'Lightning',                    '/lightning'),
        leaf('aw-cold-wave',    'Cold Wave',                    '/cold-wave'),
        leaf('aw-avalanche',    'Avalanche',                    '/avalanche'),
        leaf('aw-fire',         'Fire Safety',                  '/fire-safety'),
        leaf('aw-landslide',    'Landslide',                    '/landslide-0'),
        leaf('aw-tsunami',      'Tsunami',                      '/tsunami-0'),
        leaf('aw-home',         'Home Safety',                  '/home-safety'),
        leaf('aw-hospital',     'Hospital Safety',              '/hospital-safety'),
        leaf('aw-bio',          'Biological Emergencies',       '/biological-emergencies'),
        leaf('aw-chemical',     'Chemical Emergencies',         '/chemical-emergencies'),
        leaf('aw-nuclear',      'Nuclear Emergencies',          '/nuclear-emergencies'),
        leaf('aw-community',    'Community Coordination',       '/community-coordination'),
        leaf('aw-crowd',        'Crowd Management',             '/crowd-management'),
        leaf('aw-first-aid',    'First Aid',                    '/first-aid'),
        leaf('aw-frost',        'Frost Bite',                   '/frost-bite'),
        leaf('aw-gas',          'Gas Explosion',                '/gas-explosion'),
        leaf('aw-innovative',   'Innovative India',             '/innovative-india'),
        leaf('aw-smog',         'Smog',                         '/smog'),
        leaf('aw-stress',       'Post Disaster Stress Mgmt',    '/post-disaster-stress-management'),
        leaf('aw-monsoon',      'Prevent Monsoon Illness',      '/prevent-monsoon-illness'),
        leaf('aw-traditional',  'Traditional Techniques',       '/traditional-techniques'),
      ]),
      subGroup('rsc-sign-lang', 'Sign Language Videos', [
        leaf('sl-cyclone-prep',   'Cyclone - Preparedness',               '/cyclone-preparedness-818-mb'),
        leaf('sl-cyclone-after',  'Cyclone - During and After',           '/cyclone-during-and-after-cyclone-768-mb'),
        leaf('sl-heat-early',     'Heat Wave - Early Warning & Prep',     '/heat-wave-early-warning-preparedness-568-mb'),
        leaf('sl-heat-prep',      'Heat Wave - Preparedness',             '/heat-wave-preparedness-925-mb'),
        leaf('sl-eq-saavdhan',    'Earthquake - Saavdhan Hai Toh Jaan',   '/earthquake-saavdhan-hai-toh-jaan-hai-860-mb'),
        leaf('sl-eq-jhuko',       'Earthquake - Jhuko Dhako Pakdo',       '/earthquake-jhuko-dhako-pakdo-815-mb'),
        leaf('sl-eq-salaah',      'Earthquake - Salaah Se Salamati',      '/earthquake-salaah-se-salamati-757-mb'),
        leaf('sl-eq-resilience',  'Earthquake - Resilience',              '/earthquake-resilience-949-mb'),
        leaf('sl-flood-before',   'Flood - Before Flood',                 '/flood-flood-846-mb-0'),
        leaf('sl-flood-during',   'Flood - During Flood',                 '/flood-during-flood-102-mb'),
        leaf('sl-flood-after',    'Flood - After Flood',                  '/flood-after-flood-799-mb'),
        leaf('sl-landslide',      'Landslide',                            '/landslide-425-mb'),
        leaf('sl-urban-flood',    'Urban Flood',                          '/urban-flood-0'),
      ]),
      leaf('rsc-tech',          'Technical Documents',          '/technical-documents'),
      leaf('rsc-booklets',      'Booklets',                     '/booklets'),
      leaf('rsc-kids',          'For Kids',                     'https://ndma.gov.in/kids/index.html'),
      leaf('rsc-landslide-atlas','Landslide Hazard Atlas',      '/landslide-hazard-atlas'),
    ],
  },
  {
    id: 'alerts-hub',
    label: 'Alerts Hub',
    appRoute: '/(tabs)/alerts',
    children: [
      leaf('ah-hub',            'Alerts Hub',                   '/alerts-hub'),
      subGroup('ah-forecasts', 'Sector Specific Forecasts', [
        leaf('ssf-marine',      'Marine Forecast',              'https://mausam.imd.gov.in/imd_latest/contents/index_fisherman.php'),
        leaf('ssf-tourism',     'Tourism Forecast',             'https://internal.imd.gov.in/login/index.php?err=Not_Allowed_Without_Login'),
        leaf('ssf-thunder',     'Thunderstorm Prediction',      'https://srf.tropmet.res.in/srf/ts_prediction_system/index.php'),
        leaf('ssf-fog',         'Fog',                          'https://ews.tropmet.res.in/fog_forecast.php'),
        leaf('ssf-air-silam',   'Air Quality by SILAM Modal',   'https://nwp.imd.gov.in/silam_imd.php'),
        leaf('ssf-air',         'Air Quality',                  'https://ews.tropmet.res.in/'),
        leaf('ssf-delhi-air',   'Delhi Air Quality by Enfuser', 'https://nwp.imd.gov.in/enfuser_imd.php'),
        leaf('ssf-safar',       'Air Quality by SAFAR',         'http://safar.tropmet.res.in/'),
        leaf('ssf-pilgrimage',  'Pilgrimage Forecast',          'https://mausam.imd.gov.in/imd_latest/contents/pilgrim_forecast.php'),
        leaf('ssf-power',       'Power Sector',                 'http://14.139.247.5/power/NRLDC/'),
      ]),
      leaf('ah-active',         'Active Alerts',                'https://sachet.ndma.gov.in/'),
    ],
  },
  {
    id: 'jobs',
    label: 'Jobs',
    children: [
      leaf('jobs-ndma',         'NDMA Jobs',                    '/jobs'),
      leaf('jobs-others',       'Others',                       '/others'),
    ],
  },
  {
    id: 'media',
    label: 'Media Gallery',
    href: `${BASE}/media-gallery`,
  },
];
