export interface ProjectMetric {
  label: string;
  value: number;
  display: string;
  hot?: boolean;
}

export interface ProjectItem {
  id: string;
  idx: string;
  tag: string;
  stamp: string;
  stampColor: 'blue' | 'red' | 'green';
  name: string;
  tagline: string;
  summary: string;
  image?: string;
  darkVisual?: boolean;
  liveUrl: string;
  liveLabel: string;
  repoUrl?: string;
  stack: string[];
  architecture: string;
  builtHighlights: string[];
  metrics: ProjectMetric[];
  terminalLines: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'meditriage',
    idx: '01 / 03',
    tag: 'AI | Healthcare Technology',
    stamp: 'LIVE APP',
    stampColor: 'blue',
    name: 'MediTriage AI',
    tagline: 'Rule-validated clinical symptom triage powered by Gemini Multimodal.',
    summary:
      'An AI-focused healthcare project designed to explore symptom assessment and make healthcare-related guidance more accessible through a clear, calm digital interface.',
    image: '/assets/meditriage-logo.png',
    liveUrl: 'https://medi-traige-ai.vercel.app',
    liveLabel: 'Launch Live App ↗',
    repoUrl: 'https://github.com/Kunj272006/MediTraigeAi',
    stack: ['React', 'TypeScript', 'Gemini Multimodal API', 'Rule-Validated Triage', 'Tailwind CSS'],
    architecture:
      'Combines structured clinical ESI-level deterministic safety rules with Gemini multimodal reasoning so urgent red-flag symptoms never get buried behind conversational ambiguity.',
    builtHighlights: [
      'Deterministic Emergency Severity Index (ESI 1–5) validation layer guarding LLM outputs.',
      'Real-time vitals & symptom extraction console tuned for fast triage readability.',
      'Accessible high-contrast medical UI designed to minimize cognitive load under stress.',
    ],
    metrics: [
      { label: 'Red-Flag Guard', value: 98, display: 'ESI-1 Lock', hot: true },
      { label: 'Response Path', value: 86, display: '< 1.2s' },
      { label: 'UI Clarity', value: 94, display: 'WCAG AA' },
    ],
    terminalLines: [
      '$ triage-engine --mode=gemini-multimodal --validate=esi',
      '✓ symptom_parser: 14 red-flag rules loaded',
      '✓ routing: ESI-1 -> Trauma / Catheterization alert',
      'status: READY (vercel edge deployment)',
    ],
  },
  {
    id: 'truenorth',
    idx: '02 / 03',
    tag: 'Brand | E-commerce',
    stamp: 'SHIPPED',
    stampColor: 'red',
    name: 'True North Drip',
    tagline: 'Heavyweight 400GSM capsule storefront built around dark editorial identity.',
    summary:
      'A streetwear brand website built around visual identity, fashion, and digital presentation. Limited capsule drops, heavyweight oversized garments, and a stark editorial lookbook.',
    darkVisual: true,
    liveUrl: 'https://thetruenorthdrip.netlify.app',
    liveLabel: 'Visit Storefront ↗',
    stack: ['React', 'Editorial Motion', 'Responsive Grid', 'Netlify CDN', 'Brand Direction'],
    architecture:
      'Built like a physical lookbook zine translated to the browser: brutal silhouette framing, drop countdown urgency, and tactile hover garment switches without heavy runtime bloat.',
    builtHighlights: [
      'Bespoke streetwear lookbook typography and silhouette-driven product presentation.',
      'Interactive capsule specimen views balancing scarcity messaging with fast mobile checkout flow.',
      'Sub-second static asset delivery tuned for visual media fidelity.',
    ],
    metrics: [
      { label: 'Fabric Spec', value: 95, display: '400 GSM', hot: true },
      { label: 'First Paint', value: 92, display: '0.6s' },
      { label: 'Mobile UX', value: 90, display: '100%' },
    ],
    terminalLines: [
      '$ capsule-build --drop=archive-2026 --target=netlify',
      '✓ lookbook_assets: optimized lossless silhouettes',
      '✓ layout: asymmetric editorial grid locked',
      'status: LIVE (thetruenorthdrip.netlify.app)',
    ],
  },
  {
    id: 'ridehub',
    idx: '03 / 03',
    tag: 'Web Application | Mobility',
    stamp: 'VERIFIED',
    stampColor: 'green',
    name: 'RideHub',
    tagline: 'Unified self-drive rental aggregator with geospatial discovery and instant KYC.',
    summary:
      'A mobility-focused web project exploring how a digital interface can make ride-related experiences easier to navigate—combining geospatial map discovery, scooter/bike/car comparisons, and paperless verification.',
    image: '/assets/ridehub-logo.png',
    liveUrl: 'https://ridehub-teal.vercel.app',
    liveLabel: 'Launch Mobility App ↗',
    repoUrl: 'https://github.com/Kunj272006/ridehub',
    stack: ['React', 'TypeScript', 'Leaflet Maps', 'Supabase & RLS', 'State Machines'],
    architecture:
      'Synchronizes geospatial map markers, real-time vehicle availability filters, and transparent surge/hourly pricing calculations inside a zero-friction booking state machine.',
    builtHighlights: [
      'Interactive geospatial pickup discovery powered by Leaflet maps and vehicle-class filters.',
      'Unified transparent fare & ETA comparator across scooters, motorbikes, and city cars.',
      'Paperless verification flow backed by Supabase PostgreSQL & Row-Level Security.',
    ],
    metrics: [
      { label: 'Booking Flow', value: 92, display: '3 Steps', hot: true },
      { label: 'Map Sync', value: 88, display: '60 FPS' },
      { label: 'DB Security', value: 96, display: 'RLS On' },
    ],
    terminalLines: [
      '$ ridehub-geo --providers=unified --kyc=paperless',
      '✓ leaflet_tiles: clustered hubs hydrated',
      '✓ supabase_rls: row policies verified',
      'status: LIVE (ridehub-teal.vercel.app)',
    ],
  },
];

export interface TriageCase {
  id: string;
  label: string;
  urgency: 'critical' | 'urgent' | 'routine';
  badge: string;
  vitals: string;
  reason: string;
}

export const TRIAGE_CASES: TriageCase[] = [
  {
    id: 'chest-pain',
    label: 'Chest Pain + Diaphoresis',
    urgency: 'critical',
    badge: 'CRITICAL (ESI-1)',
    vitals: 'BP: 85/50 · HR: 122 bpm · SpO2: 91%',
    reason:
      'Acute chest pressure radiating to left arm + diaphoresis. Immediate trauma/catheterization alert dispatched.',
  },
  {
    id: 'fever-cough',
    label: 'Fever + Severe Cough',
    urgency: 'urgent',
    badge: 'URGENT (ESI-3)',
    vitals: 'Temp: 39.5°C · HR: 98 bpm · SpO2: 95%',
    reason:
      'High pyrexia (39.5°C) with persistent cough and focal lung crackles. Nebulizer & chest X-ray queued.',
  },
  {
    id: 'skin-abrasion',
    label: 'Minor Skin Abrasion',
    urgency: 'routine',
    badge: 'ROUTINE (ESI-5)',
    vitals: 'BP: 120/78 · HR: 72 bpm · SpO2: 99%',
    reason:
      'Superficial skin abrasion on forearm. Clean margins, intact neurovascular status. Dressing station routed.',
  },
];

export interface SkillGroup {
  id: string;
  pinColor: 'red' | 'blue' | 'yellow' | 'green';
  title: string;
  subtitle: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'ai',
    pinColor: 'blue',
    title: 'AI & Machine Learning',
    subtitle: 'Exploring intelligent systems and AI-powered applications.',
    items: [
      'Google Gemini Multimodal API',
      'LLM Orchestration',
      'Prompt Engineering',
      'Vision & Audio Extraction',
      'Rule-Validated Triage',
    ],
  },
  {
    id: 'dev',
    pinColor: 'yellow',
    title: 'Development',
    subtitle: 'Building and improving web experiences through code.',
    items: [
      'React',
      'TypeScript',
      'Vite',
      'GSAP & Lenis',
      'Web Motion & SVG Physics',
      'Supabase & PostgreSQL',
      'Tailwind CSS',
      'Web Audio API',
      'Leaflet Maps',
    ],
  },
  {
    id: 'edit',
    pinColor: 'red',
    title: 'Creative Editing',
    subtitle: 'Visual storytelling, pacing, transitions, and motion.',
    items: [
      'DaVinci Resolve Studio',
      'Color Grading & Film LUTs',
      'Sound Foley Design',
      'Commercial Pacing & Rhythm',
      'Kinetic Motion VFX',
    ],
  },
  {
    id: 'solve',
    pinColor: 'green',
    title: 'Problem Solving',
    subtitle: 'Breaking down complicated problems into smaller, solvable pieces.',
    items: [
      'System Architecture',
      'Pipeline Debugging',
      'State Machines',
      'Row-Level Security (RLS)',
    ],
  },
];

export const HUMOR_CARDS = [
  {
    key: 'IDEAS',
    val: 'Too many open tabs.',
    tag: 'SYSTEM MEMORY: 99.4%',
    tilt: '-1.6deg',
  },
  {
    key: 'CODE',
    val: 'A work in progress. As usual.',
    tag: 'GIT: "fixed bug (hopefully)"',
    tilt: '1.1deg',
  },
  {
    key: 'BUGS',
    val: 'Some are features. Allegedly.',
    tag: 'STATUS: UNDOCUMENTED SPEC',
    tilt: '-0.8deg',
  },
];

export const COMPANION_QUOTES = [
  'Part engineer. Part editor. Full-time debugging my life.',
  'Built with React, TypeScript, GSAP & Lenis.',
  'Build it. Break it. Debug it. Make it better. Repeat.',
  'Code has logic. Editing has timing.',
  'Ideas: Too many open tabs.',
  'Bugs: Some are features. Allegedly.',
];
