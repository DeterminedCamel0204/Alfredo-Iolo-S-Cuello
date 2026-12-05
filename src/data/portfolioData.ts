import { ProfileData } from '../types';

export const initialProfileData: ProfileData = {
  name: 'Alex Vance',
  title: 'Senior Full-Stack Engineer & Distributed Systems Architect',
  tagline: 'Designing high-throughput web architectures, responsive frontends, and reliable cloud distributed systems with craft and intention.',
  location: 'San Francisco, CA / Remote',
  statusText: 'Open to senior engineering & technical leadership roles',
  availableForOpportunities: true,
  email: 'alex.vance.dev@gmail.com',
  bio: {
    summary:
      'Full-stack engineer with over 8 years of experience building resilient cloud services, distributed pipelines, and polished, intuitive user interfaces. Passionate about developer tooling, performance engineering, and accessible web standards.',
    narrative: [
      'My journey into software engineering started with a fascination for how distributed networks communicate under scale. Over the past eight years, I have architected systems processing millions of events daily, designed fault-tolerant microservices, and built developer-first web platforms with React and TypeScript.',
      'I believe great engineering is not just about solving hard algorithmic problems, but about crafting software that is maintainable, observable, and enjoyable for both the engineers maintaining it and the end users relying on it.',
      'Outside of work, I am an active open-source contributor, mentor early-career engineers, and write technical deep-dives on concurrency models and frontend runtime optimization.'
    ],
    coreValues: [
      {
        title: 'Performance as a Feature',
        description: 'Sub-second latencies, minimal bundles, and cache-conscious engineering are foundational to exceptional user trust.'
      },
      {
        title: 'Architectural Pragmatism',
        description: 'Choosing boring, proven technology for core stability while adopting modern paradigms where they deliver tangible leverage.'
      },
      {
        title: 'Craft & Accessibility',
        description: 'Polished micro-interactions, robust keyboard accessibility, and WCAG AA compliance built in from line one.'
      },
      {
        title: 'Empathetic Collaboration',
        description: 'Writing thorough design docs, fostering blameless post-mortems, and leaving codebases cleaner than I found them.'
      }
    ]
  },
  socialLinks: [
    {
      platform: 'github',
      label: 'GitHub',
      url: 'https://github.com/alexvance-dev',
      username: 'alexvance-dev',
      primary: true
    },
    {
      platform: 'linkedin',
      label: 'LinkedIn',
      url: 'https://linkedin.com/in/alexvance-engineer',
      username: 'in/alexvance-engineer',
      primary: true
    },
    {
      platform: 'email',
      label: 'Email',
      url: 'mailto:alex.vance.dev@gmail.com',
      username: 'alex.vance.dev@gmail.com',
      primary: true
    },
    {
      platform: 'twitter',
      label: 'X / Twitter',
      url: 'https://x.com/alexvance_dev',
      username: '@alexvance_dev',
      primary: false
    }
  ],
  experiences: [
    {
      id: 'exp-1',
      role: 'Staff Software Engineer',
      company: 'Vanguard Systems',
      companyUrl: 'https://example.com',
      location: 'San Francisco, CA',
      type: 'Full-time',
      period: '2023 - Present',
      current: true,
      summary:
        'Technical lead for core platform infrastructure handling real-time telemetry, workflow orchestration, and high-volume data ingest.',
      achievements: [
        'Led architecture transition from monolithic services to an event-driven Go and Kafka pipeline, reducing p99 processing latency from 450ms to 62ms.',
        'Spearheaded the unified UI component architecture adopted across 6 cross-functional product squads, cutting feature development cycle times by 35%.',
        'Introduced end-to-end distributed tracing using OpenTelemetry, enabling proactive anomaly detection before customer impact.'
      ],
      technologies: ['TypeScript', 'React', 'Go', 'Kafka', 'PostgreSQL', 'Docker', 'Kubernetes', 'AWS']
    },
    {
      id: 'exp-2',
      role: 'Senior Full-Stack Engineer',
      company: 'Aether Metrics',
      companyUrl: 'https://example.com',
      location: 'New York, NY (Remote)',
      type: 'Full-time',
      period: '2020 - 2023',
      current: false,
      summary:
        'Architected collaborative real-time analytics dashboards and edge API gateways for enterprise cloud monitoring.',
      achievements: [
        'Built WebSocket synchronization layer handling 50,000+ concurrent clients with zero packet drops during burst traffic.',
        'Engineered dynamic SQL query visualizer with zero-latency client state caching using IndexedDB and optimistic UI updates.',
        'Mentored 4 junior and mid-level engineers through promotion cycles and established the team’s RFC design review culture.'
      ],
      technologies: ['React', 'TypeScript', 'Node.js', 'GraphQL', 'Redis', 'Tailwind CSS', 'Docker']
    },
    {
      id: 'exp-3',
      role: 'Full-Stack Software Engineer',
      company: 'Novus Labs',
      companyUrl: 'https://example.com',
      location: 'Austin, TX',
      type: 'Full-time',
      period: '2018 - 2020',
      current: false,
      summary:
        'Developed customer-facing SaaS applications and RESTful backend microservices for automated compliance reporting.',
      achievements: [
        'Created automated compliance audit engine reducing manual review duration from 4 days to 15 minutes.',
        'Refactored legacy single-page application to modern component-based architecture, improving Lighthouse performance score from 48 to 96.'
      ],
      technologies: ['React', 'JavaScript', 'Python', 'Flask', 'PostgreSQL', 'AWS S3', 'Jest']
    }
  ],
  education: [
    {
      id: 'edu-1',
      degree: 'B.S. in Computer Science',
      field: 'Software Engineering & Distributed Computing',
      institution: 'University of California, Berkeley',
      period: '2014 - 2018',
      honors: 'Summa Cum Laude • Dean’s Honors List',
      details: [
        'Concentration in Operating Systems, Algorithm Design, and Computer Networks',
        'Head Undergraduate Teaching Assistant for CS61B Data Structures'
      ]
    }
  ],
  skills: [
    {
      id: 'frontend',
      categoryName: 'Frontend Architecture & UX',
      description: 'Building accessible, fluid interfaces with zero-jank rendering and modular architecture.',
      skills: [
        { name: 'TypeScript', level: 'Expert', yearsOfExp: 7, category: 'Frontend', description: 'Advanced generics, type-level programming, strict mode systems' },
        { name: 'React 19 / Next.js', level: 'Expert', yearsOfExp: 8, category: 'Frontend', description: 'Server components, concurrent mode, custom state hooks, Suspense' },
        { name: 'Tailwind CSS', level: 'Expert', yearsOfExp: 5, category: 'Frontend', description: 'Design systems, responsive tokens, bespoke micro-interactions' },
        { name: 'State Management & Caching', level: 'Advanced', yearsOfExp: 6, category: 'Frontend', description: 'Zustand, React Query, optimistic updates, offline sync' },
        { name: 'Web Performance & Core Web Vitals', level: 'Expert', yearsOfExp: 6, category: 'Frontend', description: 'Bundle splitting, critical path rendering, layout shift mitigation' },
        { name: 'Motion / Micro-interactions', level: 'Advanced', yearsOfExp: 4, category: 'Frontend', description: 'Spring physics, layout animations, accessible reduced-motion' }
      ]
    },
    {
      id: 'backend',
      categoryName: 'Backend & Systems Engineering',
      description: 'Scalable services, streaming APIs, and resilient data processing pipelines.',
      skills: [
        { name: 'Node.js & Express', level: 'Expert', yearsOfExp: 8, category: 'Backend', description: 'Event loop tuning, async pipelines, streaming endpoints' },
        { name: 'Go (Golang)', level: 'Advanced', yearsOfExp: 4, category: 'Backend', description: 'Goroutines, channels, microservices, gRPC interfaces' },
        { name: 'Python', level: 'Advanced', yearsOfExp: 6, category: 'Backend', description: 'Data ingestion, async engines, FastAPI, internal automation' },
        { name: 'REST & GraphQL APIs', level: 'Expert', yearsOfExp: 7, category: 'Backend', description: 'Contract-first OpenAPI, GraphQL federation, rate limiting' },
        { name: 'Event Streaming (Kafka / RabbitMQ)', level: 'Advanced', yearsOfExp: 4, category: 'Backend', description: 'Message ordering, idempotent consumer groups, dead-letter queues' },
        { name: 'Authentication & Security', level: 'Advanced', yearsOfExp: 6, category: 'Backend', description: 'OAuth2, JWT, RBAC models, zero-trust network boundaries' }
      ]
    },
    {
      id: 'data-cloud',
      categoryName: 'Databases & Cloud Infrastructure',
      description: 'Zero-downtime data management, container orchestration, and cloud observability.',
      skills: [
        { name: 'PostgreSQL', level: 'Expert', yearsOfExp: 7, category: 'Data & Cloud', description: 'Query plan optimization, indexing strategies, connection pooling' },
        { name: 'Redis', level: 'Expert', yearsOfExp: 6, category: 'Data & Cloud', description: 'Distributed locks, rate limiters, pub/sub queues, caching layers' },
        { name: 'Docker & Containers', level: 'Expert', yearsOfExp: 6, category: 'Data & Cloud', description: 'Multi-stage builds, minimal base images, security scanning' },
        { name: 'Kubernetes (K8s)', level: 'Advanced', yearsOfExp: 4, category: 'Data & Cloud', description: 'Deployments, Helm charts, ingress controllers, resource limits' },
        { name: 'AWS & Cloud Platforms', level: 'Advanced', yearsOfExp: 6, category: 'Data & Cloud', description: 'ECS, S3, CloudFront, IAM, CloudWatch, Lambda' },
        { name: 'CI/CD & DevOps Automation', level: 'Expert', yearsOfExp: 6, category: 'Data & Cloud', description: 'GitHub Actions, automated test suites, blue-green deployments' }
      ]
    },
    {
      id: 'testing-methodology',
      categoryName: 'Testing & Engineering Leadership',
      description: 'Sustained velocity through automated testing, documentation, and architectural clarity.',
      skills: [
        { name: 'Automated Testing (Jest / Vitest)', level: 'Expert', yearsOfExp: 7, category: 'Testing', description: 'Test-driven development, deterministic mocking, unit coverage' },
        { name: 'End-to-End Testing (Playwright)', level: 'Advanced', yearsOfExp: 4, category: 'Testing', description: 'Cross-browser regressions, visual diffs, CI pipelines' },
        { name: 'System Design & Architecture', level: 'Expert', yearsOfExp: 6, category: 'Leadership', description: 'RFC authoring, domain-driven design, scalability planning' },
        { name: 'Observability & Monitoring', level: 'Advanced', yearsOfExp: 5, category: 'DevOps', description: 'OpenTelemetry, Prometheus, Grafana dashboards, alerting' }
      ]
    }
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'HyperStream Telemetry Engine',
      tagline: 'Real-time distributed stream processing platform for high-velocity infrastructure telemetry.',
      category: 'Cloud & Systems',
      featured: true,
      year: '2024',
      badge: 'Featured Case Study',
      description:
        'A high-throughput distributed pipeline designed to ingest, process, and summarize over 1.2M system metrics per second across hybrid cloud environments with sub-100ms window aggregation.',
      caseStudy: {
        overview:
          'Modern multi-region systems generate gigabytes of log and telemetry output each minute. Traditional relational logging engines buckled under peak spikes, causing alert lag and dropped metrics during critical outages.',
        challenge:
          'Handling sudden 10x traffic bursts without data loss, ensuring deterministic event ordering across 4 distributed regions, and keeping end-to-end pipeline latency under 120 milliseconds.',
        solution:
          'Engineered a distributed Go ingest tier that partitions incoming streams via murmur3 hashing into sharded Kafka topics. Ingested events flow through lightweight ring-buffered workers before streaming to vectorized columnar storage and real-time WebSocket subscriber channels.',
        keyFeatures: [
          'Ring-buffered memory processing delivering zero GC pauses under heavy load',
          'Distributed backpressure mechanism that gracefully buffers downstream surges',
          'Live WebSocket subscription dashboard with interactive histogram visualizers',
          'Automated dead-letter queue routing with one-click historical re-ingestion'
        ],
        technicalArchitecture: [
          'Go ingest workers deployed on Kubernetes with horizontal pod autoscaling',
          'Apache Kafka with 3x replication factor and rack-aware partitioning',
          'ClickHouse columnar data warehouse for sub-second analytical queries',
          'React + TypeScript real-time operations console with WebGL canvas plotting'
        ]
      },
      metrics: [
        { label: 'Throughput Peak', value: '1.2M+', subtext: 'events / second' },
        { label: 'End-to-End Latency', value: '58ms', subtext: 'p99 ingestion delay' },
        { label: 'Resource Reduction', value: '-48%', subtext: 'compute footprint' }
      ],
      technologies: ['Go', 'Kafka', 'ClickHouse', 'Kubernetes', 'TypeScript', 'Docker', 'Grafana'],
      githubUrl: 'https://github.com/alexvance-dev/hyperstream-engine',
      liveUrl: 'https://hyperstream-demo.dev'
    },
    {
      id: 'proj-2',
      title: 'Prism UI Design & Component System',
      tagline: 'Accessible, token-driven component architecture with headless behavior primitives.',
      category: 'Frontend & Mobile',
      featured: true,
      year: '2024',
      badge: 'Open Source',
      description:
        'A comprehensive design system and component kit built with React, TypeScript, and Tailwind CSS. Built to ensure WCAG 2.1 AA accessibility compliance out of the box with zero runtime CSS overhead.',
      caseStudy: {
        overview:
          'Inconsistent UI components across fragmented codebases caused accessibility audit failures, styling regressions, and slow feature velocity across multiple engineering teams.',
        challenge:
          'Designing an unopinionated component API that supported extensive theme customization without sacrificing strict keyboard navigation and screen-reader accessibility.',
        solution:
          'Constructed a headless primitive layer separating state logic from markup, paired with a design token compiler that exports typesafe Tailwind utility classes and CSS variables.',
        keyFeatures: [
          '45+ accessible UI primitives including modals, comboboxes, data tables, and toast managers',
          '100% automated keyboard navigation tests with Playwright',
          'Design token CLI generator supporting light, dark, and high-contrast accessibility modes',
          'Interactive documentation playground with live code previews and prop generators'
        ],
        technicalArchitecture: [
          'React 19 with strict TypeScript definitions and forwardRef ergonomics',
          'Tailwind CSS v4 tokenized utility architecture',
          'Vitest and Playwright test coverage with axe-core automated audit checks',
          'Changesets-based semantic versioning and automated npm releases'
        ]
      },
      metrics: [
        { label: 'Components', value: '45+', subtext: 'production-ready' },
        { label: 'Accessibility', value: '100%', subtext: 'WCAG 2.1 AA audited' },
        { label: 'Weekly Downloads', value: '18k+', subtext: 'via npm registry' }
      ],
      technologies: ['TypeScript', 'React', 'Tailwind CSS', 'Playwright', 'Vite', 'Storybook'],
      githubUrl: 'https://github.com/alexvance-dev/prism-ui',
      liveUrl: 'https://prism-ui-storybook.dev',
      starsCount: 840
    },
    {
      id: 'proj-3',
      title: 'OmniSync Collaborative Whiteboard',
      tagline: 'Local-first collaborative canvas with CRDT conflict resolution and sub-10ms peer sync.',
      category: 'Full Stack',
      featured: true,
      year: '2023',
      badge: 'Real-time System',
      description:
        'A multi-user spatial canvas built for architecture diagrams, interactive wireframing, and code flow planning. Powered by Yjs CRDTs and WebSockets for seamless offline-first synchronization.',
      caseStudy: {
        overview:
          'Remote engineering teams required a low-latency sketching platform that worked reliably even through spotty connections and intermittent offline phases without losing edits.',
        challenge:
          'Resolving concurrent branch modifications without merge conflicts, maintaining 60fps pan/zoom performance with 10,000+ vector shapes on canvas, and instant reconnection recovery.',
        solution:
          'Implemented Yjs Conflict-Free Replicated Data Types (CRDTs) over encrypted WebSockets, paired with an HTML5 2D Canvas rendering pipeline with quad-tree spatial indexing for viewport culling.',
        keyFeatures: [
          'Infinite zoomable vector canvas with 60fps hardware-accelerated rendering',
          'Multiplayer live presence cursors, spatial laser pointers, and live typing indicator',
          'Offline-first architecture with automatic IndexedDB persistence and reconciliation',
          'Export to SVG, PNG, and formatted Markdown architecture specs'
        ],
        technicalArchitecture: [
          'TypeScript client with custom 2D spatial canvas rendering engine',
          'Yjs CRDT state management with custom WebSockets provider',
          'Node.js signaling & room synchronization cluster running on Fly.io',
          'Redis Pub/Sub instance facilitating horizontal cross-server messaging'
        ]
      },
      metrics: [
        { label: 'Sync Latency', value: '<12ms', subtext: 'peer-to-peer average' },
        { label: 'Canvas Rendering', value: '60 FPS', subtext: 'with 10k+ elements' },
        { label: 'Active Sessions', value: '25k+', subtext: 'monthly created' }
      ],
      technologies: ['TypeScript', 'React', 'Yjs CRDT', 'WebSockets', 'Node.js', 'Canvas API', 'Redis'],
      githubUrl: 'https://github.com/alexvance-dev/omnisync-canvas',
      liveUrl: 'https://omnisync.dev'
    },
    {
      id: 'proj-4',
      title: 'VaultGate API Gateway & Rate Governor',
      tagline: 'Ultra-low overhead reverse proxy and token-bucket rate limiter for microservice fleets.',
      category: 'Cloud & Systems',
      featured: false,
      year: '2023',
      description:
        'A distributed API gateway written in Go that enforces declarative authentication policies, sliding-window rate limits, and dynamic traffic canary routing before requests hit internal clusters.',
      caseStudy: {
        overview:
          'Microservice architectures without unified perimeter guards suffer from duplicated auth logic, vulnerable internal routes, and cascading thundering herd outages during traffic spikes.',
        challenge:
          'Inspecting and authorizing incoming HTTP requests while adding less than 1.5ms of aggregate gateway overhead.',
        solution:
          'Engineered a zero-allocation Go reverse proxy employing atomic memory operations and distributed Redis token-bucket algorithms with local ring-buffer caching.',
        keyFeatures: [
          'Sub-millisecond route matching using compressed prefix trie lookups',
          'Configurable sliding-window rate limiting with client IP and API token granularity',
          'Dynamic canary weighting for zero-downtime rolling deployments',
          'Prometheus metrics exporter for ingress status codes and latency distributions'
        ],
        technicalArchitecture: [
          'Go with net/http optimizations and zero-copy response streaming',
          'Redis Cluster for distributed quota synchronization',
          'Prometheus / OpenTelemetry metrics instrumentation',
          'Dockerized multi-arch containers for arm64 and x86 deployments'
        ]
      },
      metrics: [
        { label: 'Proxy Overhead', value: '0.8ms', subtext: 'added p95 latency' },
        { label: 'Request Capacity', value: '85k', subtext: 'req/sec per node' }
      ],
      technologies: ['Go', 'Redis', 'Docker', 'Prometheus', 'Linux epoll', 'gRPC'],
      githubUrl: 'https://github.com/alexvance-dev/vaultgate-proxy',
      starsCount: 390
    },
    {
      id: 'proj-5',
      title: 'DevTrace CLI & Profiling Agent',
      tagline: 'Developer tool for inspecting local network calls, database queries, and async bottlenecks.',
      category: 'Open Source',
      featured: false,
      year: '2022',
      badge: 'CLI Tool',
      description:
        'A terminal-native developer tool that hooks into local Node.js and Go processes to display live visual flamegraphs and query timing breakdowns directly in your terminal.',
      caseStudy: {
        overview:
          'Developers frequently lose hours trying to diagnose why a local API endpoint is dragging without setting up heavy cloud tracing infrastructure.',
        challenge:
          'Creating a lightweight agent with zero external dependencies that injects safely into Node and Go runtimes without skewing execution benchmarks.',
        solution:
          'Utilized Node async_hooks and eBPF tracing probes to capture function entry and exit timestamps, rendered in terminal via Ink and Blessed terminal UI layouts.',
        keyFeatures: [
          'Interactive terminal UI with keyboard-navigable flamecharts',
          'Automated N+1 SQL query detection and alert highlights',
          'Zero-config setup: works with one command prefix (`npx devtrace run`)',
          'Snapshot export to Chromium DevTools-compatible JSON format'
        ],
        technicalArchitecture: [
          'Node.js runtime integration via AsyncLocalStorage and PerfHooks',
          'Terminal UI rendered using React-based Ink CLI framework',
          'TypeScript compiler API for source-map symbol resolution'
        ]
      },
      metrics: [
        { label: 'GitHub Stars', value: '1.4k+', subtext: 'community supported' },
        { label: 'Runtime Overhead', value: '<2%', subtext: 'during active profiling' }
      ],
      technologies: ['TypeScript', 'Node.js', 'CLI / Ink', 'AsyncHooks', 'SourceMaps'],
      githubUrl: 'https://github.com/alexvance-dev/devtrace-cli',
      starsCount: 1420
    },
    {
      id: 'proj-6',
      title: 'KubePulse Cluster Health Monitor',
      tagline: 'Lightweight, single-binary Kubernetes dashboard for resource allocation and pod metrics.',
      category: 'Cloud & Systems',
      featured: false,
      year: '2023',
      description:
        'A web dashboard and daemon that provides engineers with instant visibility into cluster health, CPU/memory overcommit ratios, and crashed pods without requiring port-forwarding scripts.',
      caseStudy: {
        overview:
          'Standard Kubernetes dashboards are heavy, complex to install, and require broad cluster permissions that security teams hesitate to grant to individual developers.',
        challenge:
          'Building a single static binary containing both the metrics collection daemon and embedded web UI that respects RBAC service accounts with zero external dependencies.',
        solution:
          'Packaged an embedded React client directly into a Go binary using `go:embed`, querying the Kubernetes Metrics Server API directly via client-go with scoped cluster roles.',
        keyFeatures: [
          'Single static binary distribution under 18MB with zero runtime dependencies',
          'Real-time memory and CPU heatmaps with namespace grouping',
          'Log stream tailer with regex filtering and colored stack traces',
          'Automated pod crash loop restart backoff diagnostics'
        ],
        technicalArchitecture: [
          'Go with official k8s.io/client-go SDK and embedded static asset bundling',
          'React 19 client with virtualized list rendering for 1000+ pod collections',
          'Lightweight WebSockets for streaming container logs in real time'
        ]
      },
      metrics: [
        { label: 'Binary Size', value: '16.4 MB', subtext: 'all assets embedded' },
        { label: 'Install Time', value: '<10s', subtext: 'via kubectl apply' }
      ],
      technologies: ['Go', 'Kubernetes', 'React', 'TypeScript', 'WebSockets', 'Tailwind CSS'],
      githubUrl: 'https://github.com/alexvance-dev/kubepulse-monitor',
      liveUrl: 'https://kubepulse.dev'
    }
  ]
};
