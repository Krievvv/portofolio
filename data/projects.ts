export interface Project {
  id: number;
  featured: boolean;
  category: 'Frontend' | 'Backend' | 'Machine Learning';
  badge: string;
  title: string;
  subtitle: string;
  desc: string;
  deliverables: string[];
  tags: string[];
  repoUrl: string;
  demoUrl: string;
  visualSvg: string;
}

export const projects: Project[] = [
  {
    id: 1,
    featured: true,
    category: 'Frontend',
    badge: 'Cpk 1.67 • Next.js',
    title: 'FAI & Cpk Recorder',
    subtitle: 'Industrial QA & Statistical Process Control',
    desc: 'A precision web platform built for First Article Inspection (FAI) and real-time Process Capability (Cpk/Cp) monitoring with structured measurement grids and automated pass/fail validation.',
    deliverables: [
      'Interactive multi-sample inspection table with automatic Cpk, Cp, mean, and standard deviation calculation.',
      'Type-safe full-stack architecture using Next.js App Router, Prisma ORM, and PostgreSQL.',
      'Role-aware quality audit trail and export-ready inspection reports.',
    ],
    tags: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'],
    repoUrl: 'https://github.com/Krievvv',
    demoUrl: '',
    visualSvg: `
      <svg viewBox="0 0 360 200" class="w-full h-full" fill="none">
        <rect width="360" height="200" fill="#FAFAFA"/>
        <rect x="24" y="22" width="312" height="156" rx="10" fill="#FFFFFF" stroke="#E4E4E7"/>
        <rect x="24" y="22" width="312" height="28" rx="10" fill="#F4F4F5"/>
        <circle cx="40" cy="36" r="3.5" fill="#D4D4D8"/>
        <circle cx="52" cy="36" r="3.5" fill="#D4D4D8"/>
        <circle cx="64" cy="36" r="3.5" fill="#D4D4D8"/>
        <text x="275" y="40" font-family="JetBrains Mono, monospace" font-size="9" fill="#059669">Cpk 1.67 PASS</text>
        <path d="M44 150 Q110 148 145 96 T225 96 T316 150" stroke="#2563EB" stroke-width="2.2" fill="#2563EB" fill-opacity="0.08"/>
        <line x1="180" y1="64" x2="180" y2="156" stroke="#18181B" stroke-width="1" stroke-dasharray="3 3"/>
        <line x1="92" y1="64" x2="92" y2="156" stroke="#EF4444" stroke-width="1" stroke-dasharray="2 3" opacity="0.7"/>
        <line x1="268" y1="64" x2="268" y2="156" stroke="#EF4444" stroke-width="1" stroke-dasharray="2 3" opacity="0.7"/>
        <text x="82" y="168" font-family="JetBrains Mono, monospace" font-size="8" fill="#71717A">LSL</text>
        <text x="172" y="168" font-family="JetBrains Mono, monospace" font-size="8" fill="#18181B">TARGET</text>
        <text x="260" y="168" font-family="JetBrains Mono, monospace" font-size="8" fill="#71717A">USL</text>
      </svg>
    `,
  },
  {
    id: 2,
    featured: true,
    category: 'Frontend',
    badge: 'PT Jawa Pos • GraphQL',
    title: 'Zetizen News Portal',
    subtitle: 'Editorial Web Platform — PT Jawa Pos',
    desc: 'Production youth editorial news platform engineered during my Frontend internship at PT Jawa Pos, focusing on fast article rendering, GraphQL content hydration, and search engine visibility.',
    deliverables: [
      'Built modular editorial article layouts, category feeds, and responsive navigation.',
      'Integrated GraphQL queries for dynamic article hydration and related stories.',
      'Implemented semantic metadata and technical SEO improvements for faster indexing.',
    ],
    tags: ['Next.js', 'React', 'GraphQL', 'SEO'],
    repoUrl: 'https://github.com/Krievvv',
    demoUrl: '',
    visualSvg: `
      <svg viewBox="0 0 360 200" class="w-full h-full" fill="none">
        <rect width="360" height="200" fill="#FAFAFA"/>
        <rect x="24" y="22" width="312" height="156" rx="10" fill="#FFFFFF" stroke="#E4E4E7"/>
        <rect x="40" y="38" width="90" height="12" rx="3" fill="#18181B"/>
        <rect x="260" y="40" width="60" height="8" rx="3" fill="#E4E4E7"/>
        <rect x="40" y="64" width="160" height="96" rx="6" fill="#F4F4F5" stroke="#E4E4E7"/>
        <rect x="52" y="126" width="110" height="8" rx="2" fill="#18181B"/>
        <rect x="52" y="140" width="80" height="6" rx="2" fill="#A1A1AA"/>
        <rect x="214" y="64" width="106" height="42" rx="6" fill="#F4F4F5"/>
        <rect x="214" y="118" width="106" height="42" rx="6" fill="#F4F4F5"/>
        <rect x="224" y="76" width="76" height="6" rx="2" fill="#52525B"/>
        <rect x="224" y="88" width="54" height="5" rx="2" fill="#A1A1AA"/>
        <rect x="224" y="130" width="70" height="6" rx="2" fill="#52525B"/>
        <rect x="224" y="142" width="50" height="5" rx="2" fill="#A1A1AA"/>
      </svg>
    `,
  },
  {
    id: 3,
    featured: true,
    category: 'Machine Learning',
    badge: 'Thesis • BiLSTM',
    title: 'BiLSTM Food Price Forecasting',
    subtitle: 'Deep Learning Time-Series Research',
    desc: 'Undergraduate thesis research utilizing Bidirectional LSTM (BiLSTM) neural networks to forecast volatile regional staple food commodity prices with systematic preprocessing and validation.',
    deliverables: [
      'Time-series data cleaning, sliding-window sequence generation, and feature scaling pipeline.',
      'Bidirectional LSTM architecture tuned against RMSE, MAE, and MAPE benchmarks.',
      'Interactive actual-vs-predicted trajectory visualization for multi-horizon forecasting.',
    ],
    tags: ['Python', 'BiLSTM', 'Deep Learning', 'Time-Series'],
    repoUrl: 'https://github.com/Krievvv',
    demoUrl: '',
    visualSvg: `
      <svg viewBox="0 0 360 200" class="w-full h-full" fill="none">
        <rect width="360" height="200" fill="#FAFAFA"/>
        <rect x="24" y="22" width="312" height="156" rx="10" fill="#FFFFFF" stroke="#E4E4E7"/>
        <line x1="48" y1="152" x2="316" y2="152" stroke="#E4E4E7"/>
        <line x1="48" y1="114" x2="316" y2="114" stroke="#F4F4F5"/>
        <line x1="48" y1="76" x2="316" y2="76" stroke="#F4F4F5"/>
        <polyline points="52,138 92,126 132,132 172,98 212,106 252,76 292,66 312,58" stroke="#18181B" stroke-width="2" fill="none"/>
        <polyline points="52,140 92,130 132,128 172,104 212,102 252,80 292,69 312,54" stroke="#059669" stroke-width="2.2" stroke-dasharray="4 3" fill="none"/>
        <circle cx="252" cy="80" r="3.5" fill="#059669"/>
        <circle cx="312" cy="54" r="4" fill="#059669"/>
        <text x="48" y="46" font-family="JetBrains Mono, monospace" font-size="9" fill="#52525B">BiLSTM Forecast vs Actual</text>
      </svg>
    `,
  },
  {
    id: 4,
    featured: false,
    category: 'Backend',
    badge: 'Go Fiber • Hybrid DB',
    title: 'Student Achievement Reporting API',
    subtitle: 'Hybrid PostgreSQL & MongoDB Service',
    desc: 'High-performance Go Fiber REST API combining relational PostgreSQL tables for structured user & role validation with MongoDB documents for flexible student achievement metadata.',
    deliverables: [
      'Clean architecture in Go Fiber with JWT authentication and RBAC middleware.',
      'Hybrid persistence layer syncing PostgreSQL relational records and MongoDB documents.',
      'Structured validation, audit logging, and automated verification workflows.',
    ],
    tags: ['Go Fiber', 'PostgreSQL', 'MongoDB', 'REST API'],
    repoUrl: 'https://github.com/Krievvv',
    demoUrl: '',
    visualSvg: `
      <svg viewBox="0 0 360 200" class="w-full h-full" fill="none">
        <rect width="360" height="200" fill="#FAFAFA"/>
        <rect x="24" y="22" width="312" height="156" rx="10" fill="#FFFFFF" stroke="#E4E4E7"/>
        <rect x="44" y="76" width="76" height="48" rx="8" fill="#18181B"/>
        <text x="82" y="104" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#FFFFFF">Go Fiber</text>
        <line x1="120" y1="92" x2="210" y2="66" stroke="#2563EB" stroke-width="1.6"/>
        <line x1="120" y1="108" x2="210" y2="134" stroke="#059669" stroke-width="1.6"/>
        <rect x="210" y="44" width="104" height="42" rx="8" fill="#EFF6FF" stroke="#BFDBFE"/>
        <text x="262" y="69" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#1D4ED8">PostgreSQL</text>
        <rect x="210" y="114" width="104" height="42" rx="8" fill="#ECFDF5" stroke="#A7F3D0"/>
        <text x="262" y="139" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#047857">MongoDB</text>
      </svg>
    `,
  },
  {
    id: 5,
    featured: false,
    category: 'Backend',
    badge: 'Node.js • REST',
    title: 'News Aggregator API',
    subtitle: 'Multi-Source Feed Ingestion Engine',
    desc: 'Backend service engineered to aggregate, normalize, and serve curated multi-source news articles with structured filtering, pagination, and low-latency endpoints.',
    deliverables: [
      'Unified article normalization schema across heterogeneous external news sources.',
      'Efficient search, category filtering, and paginated JSON responses.',
      'Error-resilient ingestion pipeline with rate-limit awareness.',
    ],
    tags: ['Node.js', 'Express', 'REST API', 'JSON'],
    repoUrl: 'https://github.com/Krievvv',
    demoUrl: '',
    visualSvg: `
      <svg viewBox="0 0 360 200" class="w-full h-full" fill="none">
        <rect width="360" height="200" fill="#FAFAFA"/>
        <rect x="24" y="22" width="312" height="156" rx="10" fill="#FFFFFF" stroke="#E4E4E7"/>
        <text x="44" y="54" font-family="JetBrains Mono, monospace" font-size="10" fill="#059669">GET /api/v1/news?topic=tech</text>
        <rect x="44" y="68" width="272" height="88" rx="6" fill="#FAFAFA" stroke="#E4E4E7"/>
        <text x="58" y="92" font-family="JetBrains Mono, monospace" font-size="9" fill="#52525B">&#123; &quot;status&quot;: 200, &quot;sources&quot;: 8,</text>
        <text x="58" y="112" font-family="JetBrains Mono, monospace" font-size="9" fill="#18181B">  &quot;items&quot;: [&#123; &quot;title&quot;: &quot;...&quot; &#125;],</text>
        <text x="58" y="132" font-family="JetBrains Mono, monospace" font-size="9" fill="#2563EB">  &quot;latencyMs&quot;: 18 &#125;</text>
      </svg>
    `,
  },
  {
    id: 6,
    featured: false,
    category: 'Frontend',
    badge: 'Web App • Attendance',
    title: 'Presence Attendance System',
    subtitle: 'Digital Check-In & Activity Tracking',
    desc: 'Interactive attendance web application designed to streamline daily check-ins, team attendance summaries, and automated reporting dashboards.',
    deliverables: [
      'Timestamped check-in/check-out workflow with instant status validation.',
      'Admin attendance logs with date filtering and exportable summaries.',
      'Responsive interface optimized for both mobile and desktop browsers.',
    ],
    tags: ['Frontend', 'JavaScript', 'SQL', 'Web'],
    repoUrl: 'https://github.com/Krievvv',
    demoUrl: '',
    visualSvg: `
      <svg viewBox="0 0 360 200" class="w-full h-full" fill="none">
        <rect width="360" height="200" fill="#FAFAFA"/>
        <rect x="24" y="22" width="312" height="156" rx="10" fill="#FFFFFF" stroke="#E4E4E7"/>
        <circle cx="88" cy="100" r="34" fill="#ECFDF5" stroke="#059669" stroke-width="2"/>
        <polyline points="74,100 84,110 104,90" stroke="#059669" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="148" y="72" width="150" height="12" rx="4" fill="#18181B"/>
        <rect x="148" y="96" width="112" height="8" rx="3" fill="#A1A1AA"/>
        <rect x="148" y="116" width="90" height="20" rx="6" fill="#F4F4F5" stroke="#E4E4E7"/>
        <text x="162" y="129" font-family="JetBrains Mono, monospace" font-size="8" fill="#18181B">08:00 WIB</text>
      </svg>
    `,
  },
  {
    id: 7,
    featured: false,
    category: 'Frontend',
    badge: 'Health Tech • Web',
    title: 'GendutKurus Health Tracker',
    subtitle: 'BMI & Personalized Calorie Utility',
    desc: 'Interactive health calculation and tracking web app enabling users to monitor Body Mass Index (BMI), daily calorie targets, and actionable nutrition recommendations.',
    deliverables: [
      'Instant BMI and daily caloric needs calculation engine with visual indicators.',
      'Clean, approachable card-based interface with clear health status feedback.',
      'Mobile-first layout built for everyday personal health tracking.',
    ],
    tags: ['Web App', 'JavaScript', 'Tailwind CSS'],
    repoUrl: 'https://github.com/Krievvv',
    demoUrl: '',
    visualSvg: `
      <svg viewBox="0 0 360 200" class="w-full h-full" fill="none">
        <rect width="360" height="200" fill="#FAFAFA"/>
        <rect x="24" y="22" width="312" height="156" rx="10" fill="#FFFFFF" stroke="#E4E4E7"/>
        <path d="M96 138 A84 84 0 0 1 264 138" stroke="#E4E4E7" stroke-width="14" stroke-linecap="round"/>
        <path d="M134 72 A84 84 0 0 1 226 72" stroke="#059669" stroke-width="14" stroke-linecap="round"/>
        <text x="180" y="124" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="24" fill="#18181B">21.8</text>
        <text x="180" y="144" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#059669">OPTIMAL BMI</text>
      </svg>
    `,
  },
];
