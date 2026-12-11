export interface ArchitectureNode {
  title: string;
  role: string;
  tech: string;
  description: string;
}

export interface KeyFeature {
  title: string;
  description: string;
  badge?: string;
}

export interface EngineeringDecision {
  title: string;
  choice: string;
  rationale: string;
}

export interface DeepDiveSection {
  kicker: string;
  title: string;
  description: string;
  items: {
    title: string;
    description: string;
    badge?: string;
  }[];
}

export interface ProjectScreenshot {
  image: string;
  title: string;
  subtitle: string;
  description: string;
  tag: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  kicker: string;
  tagline: string;
  category: 'Full-Stack' | 'AI / ML' | 'Automation' | 'Systems' | 'Mobile';
  categoryLabel: string;
  period: string;
  status: string;
  role: string;
  heroImage: string;
  secondaryImage?: string;
  aspectRatio: string;
  liveUrl: string;
  liveUrlLabel?: string;
  githubUrl: string;
  summary: string;
  problem: string;
  solution: string;
  overviewNotes?: string;
  overviewHeading?: string;
  clientMeta?: {
    client: string;
    industry: string;
    location: string;
    established: string;
    projectType: string;
  };
  problemTitle?: string;
  problemPoints?: string[];
  solutionHighlights?: string[];
  architecture: {
    summary: string;
    flow: ArchitectureNode[];
  };
  features: KeyFeature[];
  technicalImplementation: {
    heading: string;
    description: string;
    points: string[];
  };
  decisionsKicker?: string;
  decisionsTitle?: string;
  engineeringDecisions: EngineeringDecision[];
  techStack: {
    category: string;
    skills: string[];
  }[];
  cardSkills?: string[];
  deployment: {
    frontend: string;
    backend: string;
    database: string;
    details: string;
  };
  metrics: {
    label: string;
    value: string;
  }[];
  customerExperience?: DeepDiveSection;
  operations?: DeepDiveSection;
  specializedSystem?: DeepDiveSection;
  outcomes?: {
    summary: string;
    points: string[];
    kicker?: string;
    title?: string;
    conclusion?: string;
  };
  showcaseSection?: {
    kicker: string;
    title: string;
    description: string;
    layout: 'mobile' | 'wide';
  };
  screenshots?: ProjectScreenshot[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'placeprep',
    slug: '/projects/placeprep',
    title: 'PlacePrep',
    kicker: 'Placement Preparation & Assessment Platform',
    tagline: 'Curated aptitude modules, practice assessments, resume tools, and student progress analytics deployed with React and Spring Boot.',
    category: 'Full-Stack',
    categoryLabel: 'Full-Stack Platform',
    period: '2024 — 2025',
    status: 'Production Deployed',
    role: 'Full-Stack Developer',
    heroImage: '/assets/placeprep.jpg',
    secondaryImage: '/assets/placerep-process.png',
    aspectRatio: '1768/889',
    liveUrl: 'https://placeprep.mvdev.in',
    githubUrl: 'https://github.com/mohanavelan-s/placeprep',
    summary: 'A full-stack placement preparation platform engineered for students. PlacePrep delivers curated aptitude practice modules, mock assessment workflows, resume tools, and performance tracking — deployed on Vercel with a Java 21 / Spring Boot 3.3.4 REST API on Railway, PostgreSQL / Supabase, OAuth authentication, a packaged Android APK build, and Model Context Protocol (MCP) client integration.',
    problem: 'Final-year students encounter friction preparing for placements across disparate, disorganized resources — lacking structured practice modules, clear analytics, and unified mock preparation tracks across web and mobile.',
    solution: 'Designed a unified platform that integrates topic practice modules, performance dashboards, resume tools, OAuth sign-in, mobile access via Android APK, and MCP client integration with minimal operational overhead.',
    architecture: {
      summary: 'Decoupled full-stack architecture connecting React and Android APK clients with a Java 21 / Spring Boot 3.3.4 REST API on Railway, PostgreSQL / Supabase datastore, and MCP tooling.',
      flow: [
        {
          title: 'Frontend & Mobile Clients',
          role: 'Web SPA & Android Application',
          tech: 'React · Tailwind CSS · Android APK · Vercel Edge',
          description: 'Responsive single-page application rendering topic modules and performance dashboards, with a packaged Android APK for on-device mobile practice.'
        },
        {
          title: 'REST API & Security',
          role: 'Backend Controller & Business Logic',
          tech: 'Java 21 · Spring Boot 3.3.4 · OAuth 2.0 · Spring Security',
          description: 'Spring Security with OAuth authentication, stateless JWT verification, role-based access control (RBAC), Jakarta Validation, and CORS handling.'
        },
        {
          title: 'Database & Connection Pool',
          role: 'Data Persistence & Transaction Management',
          tech: 'Spring JDBC · HikariCP · PostgreSQL / Supabase',
          description: 'High-performance connection pooling via HikariCP, structured queries with JdbcTemplate, and relational integrity.'
        },
        {
          title: 'MCP Client & External Services',
          role: 'AI Protocol & External Integrations',
          tech: 'Model Context Protocol (MCP) · Cloudinary · Razorpay Gateway',
          description: 'MCP client integration for structured AI contextual tooling, Cloudinary for resume media assets, and server-side Razorpay signature verification.'
        }
      ]
    },
    features: [
      {
        title: 'Topic-Wise Practice Modules',
        description: 'Structured modules covering quantitative aptitude, logical reasoning, and technical interview preparation.',
        badge: 'Core'
      },
      {
        title: 'Performance & Progress Analytics',
        description: 'Visual feedback tracking assessment completion, score histories, and practice consistency.',
        badge: 'Analytics'
      },
      {
        title: 'OAuth Authentication',
        description: 'OAuth 2.0 social sign-in integrated alongside stateless Spring Security JWT authentication for secure, frictionless student onboarding.',
        badge: 'Security'
      },
      {
        title: 'Android Application Build (APK)',
        description: 'Packaged Android application build (APK) providing direct mobile access to practice questions, assessments, and study metrics.',
        badge: 'Mobile'
      },
      {
        title: 'MCP Client Integration',
        description: 'Model Context Protocol (MCP) client integration enabling structured, context-driven AI workflows and standardized tool interaction within the platform.',
        badge: 'AI / Tooling'
      },
      {
        title: 'Resume Tools',
        description: 'Structured resume creation and review tools tailored for campus placement preparation criteria.',
        badge: 'Career'
      },
      {
        title: 'Payment Integration',
        description: 'Razorpay integration with server-side signature verification for accessing premium mock test series.',
        badge: 'Integration'
      }
    ],
    technicalImplementation: {
      heading: 'Spring Boot REST Architecture, Security & MCP',
      description: 'Engineered with strict separation of concerns between client state, typed Spring Boot controllers, and secure database operations.',
      points: [
        'Built with Java 21 LTS and Spring Boot 3.3.4, implementing Spring Security with OAuth authentication and stateless JWT role-based access control.',
        'Packaged an Android APK application build for mobile practice access alongside the responsive React web client on Vercel.',
        'Integrated Model Context Protocol (MCP) client to standardize context-driven AI interactions and tool calling.',
        'Configured HikariCP connection pooling and Spring JDBC / JdbcTemplate for reliable query execution against PostgreSQL / Supabase.',
        'Enforced Jakarta Validation on API request models, strict CORS policies, and server-side Razorpay signature verification.'
      ]
    },
    engineeringDecisions: [
      {
        title: 'Java 21 LTS & Spring Boot Backend',
        choice: 'Java 21 + Spring Boot 3.3.4 on Railway',
        rationale: 'Provided enterprise-grade concurrency, strict type safety, predictable memory management, and robust security middleware.'
      },
      {
        title: 'OAuth 2.0 & Stateless JWT Security',
        choice: 'OAuth Sign-In + Spring Security JWT',
        rationale: 'Enabled friction-free student authentication while maintaining stateless, secure authorization across distributed API endpoints.'
      },
      {
        title: 'MCP (Model Context Protocol) Client',
        choice: 'Model Context Protocol Integration',
        rationale: 'Standardizes tool execution and external context ingestion for AI features using open protocol specifications.'
      },
      {
        title: 'HikariCP & Spring JDBC',
        choice: 'HikariCP + Spring JdbcTemplate',
        rationale: 'Minimizes connection acquisition latency and provides precise SQL query control for assessment tracking.'
      }
    ],
    techStack: [
      {
        category: 'Client & Mobile',
        skills: ['React', 'Android APK', 'Tailwind CSS', 'Vite', 'Lucide React']
      },
      {
        category: 'Backend & Security',
        skills: ['Java 21', 'Spring Boot 3.3.4', 'OAuth 2.0', 'Spring Security', 'REST APIs', 'Spring JDBC', 'HikariCP', 'Jakarta Validation']
      },
      {
        category: 'AI & Data Services',
        skills: ['Model Context Protocol (MCP)', 'PostgreSQL', 'Supabase', 'Cloudinary']
      },
      {
        category: 'Cloud & Infrastructure',
        skills: ['Vercel', 'Railway', 'Razorpay', 'Git']
      }
    ],
    cardSkills: ['Spring Boot', 'Android APK', 'Tailwind CSS', 'Vite', 'Lucide React'],
    deployment: {
      frontend: 'Vercel Edge Global Network & Android APK Build',
      backend: 'Railway (Java 21 / Spring Boot 3.3.4 Container)',
      database: 'PostgreSQL / Supabase',
      details: 'Live frontend at placeprep.mvdev.in with Spring Boot health check verified at Railway.'
    },
    metrics: [
      { label: 'Frontend Host', value: 'Vercel Edge' },
      { label: 'Mobile Build', value: 'Android APK' },
      { label: 'Backend Stack', value: 'Spring Boot 3' },
      { label: 'AI Protocol', value: 'MCP Client' }
    ]
  },
  {
    id: 'lexguard-ai',
    slug: '/projects/lexguard-ai',
    title: 'LexGuard AI',
    kicker: 'AI-Powered Legal Intelligence & Statutory Grounding',
    tagline: 'Intelligent contract risk scoring, multi-statute Indian legal consultation, landmark precedent retrieval, and rapid emergency advisory powered by Gemini and Node.js.',
    category: 'AI / ML',
    categoryLabel: 'AI & Legal Intelligence',
    period: '2025',
    status: 'Production Deployed',
    role: 'Full-Stack Developer',
    heroImage: '/assets/lexguard-ai.png',
    secondaryImage: '/assets/lexguard-ai-wide.png',
    aspectRatio: '16/9',
    liveUrl: 'https://lexguard-ai.mvdev.in',
    githubUrl: 'https://github.com/mohanavelan-s/lexguard-ai',
    summary: 'A full-stack legal intelligence platform engineered to demystify complex legal agreements and provide accessible legal awareness for individuals, startups, and SMBs under Indian law. Powered by Google Gemini 2.5 Flash via the official @google/genai SDK, LexGuard AI performs clause-by-clause contract risk auditing, multi-turn statutory consultations grounded in both modern and historical Indian legislation (BNS, BNSS, Indian Contract Act 1872, Consumer Protection Act), semantic search across 50 landmark judicial precedents, an emergency rights guide for law enforcement encounters, and automated emergency alert dispatching via SMTP, SMS, and Telegram.',
    problem: 'Legal documents, service contracts, and statutory compliance procedures in India are often opaque, dense, and prohibitively expensive for everyday individuals and early-stage founders to review. Citizens facing urgent situations (police detention, arbitrary FIRs, unfair tenant clauses) often lack immediate, actionable guidance on their statutory rights and landmark judicial protections.',
    solution: 'Architected a responsive, privacy-conscious legal copilot that parses raw contract text or uploaded documents to identify unfair terms, calculates a deterministic risk score (0–100), explains critical clauses in plain language, references relevant Indian statutes and Supreme Court precedents, and equips citizens with verified rights guides during emergencies — while maintaining a strict disclaimer that it serves as educational legal intelligence rather than licensed legal counsel.',
    overviewNotes: 'Educational and informational legal analysis tool. LexGuard AI provides statutory context, clause risk indicators, and legal awareness; it is not a law firm and does not provide formal attorney-client privileged legal representation.',
    architecture: {
      summary: 'Full-stack architecture pairing a React 18 / Vite single-page application with an Express / Node.js API server, Google Gemini LLM reasoning via @google/genai, PostgreSQL persistence for document history and legal directories, and multi-channel webhook dispatching.',
      flow: [
        {
          title: 'Client Interface & State',
          role: 'SPA & State Management',
          tech: 'React 18 · Vite 5 · Tailwind CSS · Zustand · Lucide React',
          description: 'Interactive single-page application with responsive dark/light themes, drag-and-drop document upload, real-time risk heatmaps, markdown response streaming, and client-side Zustand state stores.'
        },
        {
          title: 'Express API Gateway & Security',
          role: 'Backend REST Controller & Guardrails',
          tech: 'Node.js · Express · Helmet · CORS · express-rate-limit',
          description: 'RESTful backend gateway orchestrating request validation, multi-tier rate limiting for AI endpoints, PDF/text parsing middleware, and input sanitization.'
        },
        {
          title: 'Legal AI Engine & Statutory Grounding',
          role: 'LLM Reasoning & Output Structuring',
          tech: 'Google Gemini API · @google/genai · Structured Prompts',
          description: 'Grounding engine injecting curated Indian legal corpora (Bharatiya Nyaya Sanhita, BNSS, Indian Contract Act) and formatting deterministic JSON risk assessments and clause-level remediations.'
        },
        {
          title: 'Precedent Store & Persistence',
          role: 'Relational Database & Directory',
          tech: 'PostgreSQL · pg pool · Landmark Precedents DB',
          description: 'Relational storage maintaining indexed landmark judicial rulings across 5 legal domains, verified advocate directories, and user audit session records.'
        },
        {
          title: 'Emergency Dispatch Integration',
          role: 'Multi-Channel Alert Gateway',
          tech: 'Nodemailer (SMTP) · Twilio / SMS Webhook · Telegram Bot API',
          description: 'Multi-channel broadcast micro-pipeline dispatching instant emergency notifications containing user location, contact details, and timestamped SOS payloads to pre-configured trusted contacts.'
        }
      ]
    },
    features: [
      {
        title: 'AI Contract Clause Scanner',
        description: 'Parses raw text or documents, calculates an overall risk score (0–100), and classifies clauses into Favorable, Neutral, Risky, or Critical categories with specific redline rewrites.',
        badge: 'Core AI'
      },
      {
        title: 'Statutory Indian Legal Consultation',
        description: 'Interactive multi-turn legal assistant grounded in the Bharatiya Nyaya Sanhita (BNS), BNSS, IPC/CrPC, Contract Act 1872, Consumer Protection Act 2019, and IT Act 2000.',
        badge: 'Statutory'
      },
      {
        title: 'Landmark Judicial Precedents Search',
        description: 'Structured, searchable catalog of 50 landmark Supreme Court and High Court judgments across constitutional, criminal, labor, and consumer jurisprudence with citations and ratio decidendi.',
        badge: 'Precedents'
      },
      {
        title: 'Emergency Rights & Arrest Advisor',
        description: 'Quick-reference operational guide detailing fundamental rights under Article 22, D.K. Basu guidelines, arrest memorandum mandates, search/seizure protocols, and bailable offense procedures.',
        badge: 'Civic Tech'
      },
      {
        title: 'Multi-Channel SOS Alert Dispatcher',
        description: 'One-click emergency broadcast dispatching synchronized email, SMS, and Telegram bot notifications to designated emergency contacts during law enforcement detentions.',
        badge: 'Safety'
      },
      {
        title: 'Verified Legal Directory',
        description: 'Directory filterable by practice domain (Criminal, Corporate, Cyber, Family, Property) and jurisdiction, connecting users with qualified advocates.',
        badge: 'Directory'
      }
    ],
    technicalImplementation: {
      heading: 'Multi-Statute Prompt Engineering, Structured JSON Contracts, and Rate-Limited Multi-Channel Delivery',
      description: 'Implementing high-fidelity legal intelligence requires rigorous output structuring, deterministic risk classification, and guardrails to prevent hallucinated legal claims.',
      points: [
        'Engineered strict system prompts for the Gemini model enforcing structured JSON extraction for contract analysis, returning explicit arrays of clauses, risk ratings, rationale, and redline suggestions.',
        'Designed fallback mechanisms to handle long-form legal documents through chunking and summary synthesis while staying within token budgets and latency constraints.',
        'Grounded legal consultations with contextual Indian statutory mappings, bridging the transition between historical colonial codes (IPC, CrPC, IEA) and the enacted Bharatiya Nyaya Sanhita frameworks.',
        'Integrated transactional emergency dispatch combining SMTP transport via Nodemailer with REST webhooks for SMS gateways and Telegram bot APIs.',
        'Implemented robust client-side state management using Zustand with local caching to maintain interactive analysis sessions without unnecessary re-fetching.'
      ]
    },
    engineeringDecisions: [
      {
        title: 'Google Gemini 2.5 Flash via @google/genai SDK',
        choice: '@google/genai Official SDK with Gemini 2.5 Flash',
        rationale: 'Provided exceptional instruction-following for structured JSON extraction and multi-turn legal reasoning at sub-second response times with minimal operational latency.'
      },
      {
        title: 'PostgreSQL Relational Schema vs Unstructured Document Store',
        choice: 'PostgreSQL with pg Connection Pooling',
        rationale: 'Ensured strict relational integrity for lawyer profiles, indexed case law precedent lookups, and structured risk history records.'
      },
      {
        title: 'Statutory Grounding Strategy',
        choice: 'Domain-Specific System Prompts with Indian Jurisprudential Guardrails',
        rationale: 'Prevented jurisdiction confusion (e.g. US Common Law vs Indian Statute) by hard-constraining responses to the Indian legal ecosystem, constitutional articles, and Supreme Court standards.'
      }
    ],
    techStack: [
      {
        category: 'Frontend Application',
        skills: ['React 18', 'Vite 5', 'Tailwind CSS', 'Zustand', 'Lucide React', 'Axios']
      },
      {
        category: 'Backend & API',
        skills: ['Node.js', 'Express', 'Helmet', 'CORS', 'express-rate-limit']
      },
      {
        category: 'AI & Machine Learning',
        skills: ['Google Gemini API', '@google/genai', 'Gemini 2.5 Flash', 'Structured JSON Output', 'Prompt Engineering']
      },
      {
        category: 'Database & Storage',
        skills: ['PostgreSQL', 'pg (node-postgres)', 'Connection Pooling', 'Relational Schemas']
      },
      {
        category: 'Integrations & Alerts',
        skills: ['Nodemailer (SMTP)', 'Twilio / SMS Webhook', 'Telegram Bot API', 'Vercel Deployment']
      }
    ],
    deployment: {
      frontend: 'React 18 / Vite on Vercel Edge CDN',
      backend: 'Node.js / Express API Runtime',
      database: 'PostgreSQL Relational Database',
      details: 'Deployed at lexguard-ai.mvdev.in with secure environment variable management, TLS encryption, and Vercel edge delivery.'
    },
    metrics: [
      { label: 'Core AI Model', value: 'Gemini 2.5' },
      { label: 'Legal Corpora', value: 'BNS & IPC' },
      { label: 'Case Precedents', value: '50+ Landmark' },
      { label: 'Emergency Alert', value: 'SMS & Telegram' }
    ],
    specializedSystem: {
      kicker: 'Jurisprudential Intelligence Engine',
      title: 'Statutory Grounding & Rapid Civic Defense',
      description: 'Architecture and knowledge base design ensuring accurate Indian statutory alignment, risk grading, and real-time emergency dispatching.',
      items: [
        {
          title: 'BNS & BNSS Legislative Transition',
          description: 'Contextual prompt grounding providing statutory mapping across Bharatiya Nyaya Sanhita (BNS) / IPC, Bharatiya Nagarik Suraksha Sanhita (BNSS) / CrPC, and the Indian Evidence Act.',
          badge: 'Grounding'
        },
        {
          title: 'Deterministic Risk Classification',
          description: 'Structured output schemas scoring contracts across 4 liability dimensions: unilateral termination, indemnity asymmetry, IP forfeiture, and restrictive covenants.',
          badge: 'Risk Engine'
        },
        {
          title: 'Landmark Precedent Knowledge Base',
          description: 'Curated repository of 50 landmark Supreme Court decisions (e.g., Kesavananda Bharati, Maneka Gandhi, D.K. Basu) with case summaries and ratio decidendi.',
          badge: 'Case Law'
        },
        {
          title: 'Emergency SOS Broadcast Pipeline',
          description: 'Synchronized multi-channel alert dispatcher delivering GPS coordinates and emergency status updates via SMTP email, SMS webhooks, and Telegram bots.',
          badge: 'Emergency'
        }
      ]
    },
    outcomes: {
      summary: 'Demonstrated how generative AI and structured full-stack engineering can make complex legal legalese understandable and actionable for non-lawyers while maintaining ethical disclaimers and statutory precision.',
      points: [
        'Accurately classifies contracts into quantifiable risk scores with granular clause-by-clause rationale.',
        'Provides fast, context-aware answers to Indian legal inquiries with statutory citations.',
        'Equips users with instant offline-ready constitutional rights reminders during critical police encounters.'
      ]
    }
  },
  {
    id: 'spot-registration',
    slug: '/projects/spot-registration',
    title: 'Spot Registration',
    kicker: "AIROX '26 Event Operations & Registration Desk",
    tagline: 'Live symposium-day participant registration, real-time dual-store syncing with Google Sheets and Supabase, capacity enforcement, and certificate issuance desk.',
    category: 'Full-Stack',
    categoryLabel: 'Event Operations Platform',
    period: '2026',
    status: 'Production Deployed',
    role: 'Full-Stack Developer & Technical Lead',
    heroImage: '/assets/spot-registration.png',
    secondaryImage: '/assets/spot-registration-wide.png',
    aspectRatio: '16/9',
    liveUrl: 'https://spot-registration.mvdev.in',
    githubUrl: 'https://github.com/mohanavelan-s/spot-registration',
    summary: "A real-time on-the-spot registration and event operations platform engineered for AIROX '26, the national technical symposium hosted by the Department of Artificial Intelligence & Data Science. Spot Registration solved symposium-day crowd congestion at the physical registration counters through an instant walk-in registration pipeline, live two-way synchronization between Supabase (PostgreSQL) and the organizers' Google Sheets via the official Google Service Account API, dynamic event capacity caps, pre-symposium spreadsheet data normalization with SheetJS, and an integrated certificate distribution desk.",
    problem: 'On the morning of large engineering symposiums, physical registration desks face intense queues of unannounced walk-in participants, offline cash/UPI payments, and disjointed coordination with departmental faculty. Standard Google Forms fail during high concurrency, lack role-based access for student coordinators, and risk desynchronizing pre-registered online participant lists from on-site walk-ins.',
    solution: 'Built an event operations console featuring sub-10-second walk-in participant onboarding, dual-store persistence syncing Supabase PostgreSQL with Google Sheets in real time, spreadsheet import normalization with SheetJS, role-based controls for admin, coordinators, and certificate desks, and real-time attendance verification to ensure only qualified attendees receive certificates.',
    overviewNotes: "Distinct from the AIROX '26 marketing website (pre-event promotion and online registration) and Zero Hour Console (the 60-minute hackathon coordination clock). Spot Registration was the physical registration desk operating system deployed on-site for day-of-event check-ins, walk-in ticketing, capacity management, and certificate issuance.",
    architecture: {
      summary: 'Event-driven operations architecture combining a React 19 / Vite single-page application with an Express TypeScript API server, Supabase (PostgreSQL) primary datastore with RLS, and asynchronous mirrored synchronization to Google Sheets using the official Google Service Account API.',
      flow: [
        {
          title: 'Desk UI & Registration Console',
          role: 'Operator Interface & State',
          tech: 'React 19 · Vite · Tailwind CSS v4 · Motion · Lucide React',
          description: 'High-speed operator interface with debounced search, keyboard shortcuts, fast walk-in modals, badge printing triggers, and role-based view switching.'
        },
        {
          title: 'Express API & Auth Layer',
          role: 'Type-Safe REST Gateway',
          tech: 'Node.js · Express · TypeScript · JWT · RBAC Middleware',
          description: 'Type-safe REST backend enforcing role-based permissions (Admin, Coordinator, Registration Desk, Certificate Desk), input validation, and audit logging.'
        },
        {
          title: 'Primary Relational Store',
          role: 'Transactional Persistence & RLS',
          tech: 'Supabase · PostgreSQL · Row Level Security (RLS)',
          description: 'Authoritative relational database storing participant profiles, event enrollment relations, payment records, and timestamped audit logs.'
        },
        {
          title: 'Real-Time Google Sheets Mirror',
          role: 'Asynchronous Faculty Sync',
          tech: 'Google Sheets API v4 · googleapis · Service Account',
          description: 'Bidirectional background sync engine maintaining an updated Google Sheet for faculty advisors and event coordinators without causing concurrency lockouts.'
        },
        {
          title: 'Spreadsheet Ingestion & Normalizer',
          role: 'Batch Data Preprocessing',
          tech: 'SheetJS (xlsx) · Schema Reconciliation · Deduplication',
          description: 'Ingestion pipeline parsing inconsistent pre-symposium registration spreadsheets (.csv/.xlsx), sanitizing phone numbers and college names, and deduplicating entries.'
        }
      ]
    },
    features: [
      {
        title: 'Sub-10-Second Walk-In Registration',
        description: 'Streamlined single-modal form capturing student details, event selection, and payment status, generating instant participant IDs and printable badges.',
        badge: 'High Speed'
      },
      {
        title: 'Dual-Store Real-Time Synchronization',
        description: 'Writes every registration immediately to Supabase PostgreSQL and mirrors the row into the department master Google Sheet using Googleapis service account authentication.',
        badge: 'Dual-Store'
      },
      {
        title: 'Role-Based Desk Access (RBAC)',
        description: 'Granular access tiers for Administrators, Department Coordinators, Front Desk Walk-In Staff, and Certificate Issuance Teams.',
        badge: 'Security'
      },
      {
        title: 'Dynamic Event Capacity Caps',
        description: 'Real-time counter enforcing maximum participant thresholds per event (hackathons, paper presentations, workshops) to prevent venue overcrowding.',
        badge: 'Capacity'
      },
      {
        title: 'Pre-Event Spreadsheet Normalizer',
        description: 'In-browser and server-side spreadsheet parsing using SheetJS (xlsx) to clean, validate, and import bulk online pre-registrations into the system.',
        badge: 'ETL / Ingestion'
      },
      {
        title: 'Certificate Distribution Verification',
        description: 'Integrated issuance desk enabling staff to verify actual event attendance before issuing physical or digital participation certificates.',
        badge: 'Verification'
      }
    ],
    technicalImplementation: {
      heading: 'Resilient Dual-Store Architecture, High-Speed Desk Workflows, and Concurrency Controls',
      description: 'Managing on-site symposium check-in requires sub-second UI responsiveness, bulletproof persistence against connectivity drops, and immediate visibility for faculty coordinators.',
      points: [
        'Engineered an asynchronous sync worker connecting the Express backend to Google Sheets API v4 using Google Service Account credentials, isolating third-party API latency from the operator response time.',
        'Designed normalized relational schemas in Supabase PostgreSQL with foreign key constraints between participants, events, payments, and audit logs.',
        'Built a resilient SheetJS (xlsx) ingestion pipeline with column fuzzy-matching to import varied online pre-registration spreadsheets without manual reformatting.',
        'Implemented role-based middleware validating JWT claims across distinct operational roles: Admin, Coordinator, Registration Desk, and Certificate Desk.',
        'Integrated optimistic UI updates and instant client-side filtering over hundreds of participant records using React 19 and Tailwind CSS v4.'
      ]
    },
    engineeringDecisions: [
      {
        title: 'Dual-Store (Supabase + Google Sheets) vs Single Database',
        choice: 'Supabase as Authoritative Store + Google Sheets as Real-Time Mirror',
        rationale: 'Faculty advisors and non-technical coordinators required instant access in Google Sheets, while the registration desk needed relational transactional integrity, fast queries, and role security.'
      },
      {
        title: 'TypeScript & React 19 Stack',
        choice: 'Full-Stack TypeScript with React 19 and Tailwind CSS v4',
        rationale: 'Shared data interfaces across frontend and backend minimized runtime schema discrepancies, while Tailwind v4 delivered ultra-fast CSS compilation and lightweight bundles.'
      },
      {
        title: 'Asynchronous Spreadsheet Mirroring',
        choice: 'Non-Blocking Queue for Google Sheets API Calls',
        rationale: 'Prevented Google Sheets API rate limits and network jitter from stalling the physical registration desk checkout workflow.'
      }
    ],
    techStack: [
      {
        category: 'Frontend Desk Interface',
        skills: ['React 19', 'Vite', 'Tailwind CSS v4', 'Motion (framer-motion)', 'Lucide React']
      },
      {
        category: 'Backend & API',
        skills: ['Node.js', 'Express', 'TypeScript', 'JWT Auth', 'REST API']
      },
      {
        category: 'Databases & Storage',
        skills: ['Supabase', 'PostgreSQL', 'Row Level Security', 'Relational Schemas']
      },
      {
        category: 'Spreadsheets & Automation',
        skills: ['Google Sheets API v4', 'googleapis', 'Google Service Account', 'SheetJS (xlsx)']
      },
      {
        category: 'DevOps & Deployment',
        skills: ['Vercel', 'Git', 'GitHub CI', 'Environment Variables']
      }
    ],
    deployment: {
      frontend: 'React 19 / Vite deployed on Vercel',
      backend: 'Node.js / Express TypeScript API on Vercel Serverless / Node Runtime',
      database: 'Supabase Cloud PostgreSQL',
      details: 'Live at spot-registration.mvdev.in with automated dual-store sync to Google Sheets and SSL certificate management via Cloudflare DNS.'
    },
    metrics: [
      { label: 'Walk-In Speed', value: '< 10 Seconds' },
      { label: 'Dual-Store Sync', value: 'Supabase + Sheets' },
      { label: 'Access Control', value: '4 RBAC Roles' },
      { label: 'Data Ingestion', value: 'SheetJS / XLSX' }
    ],
    operations: {
      kicker: 'Live Counter Operations',
      title: 'Symposium Check-In & Dual-Store Sync Architecture',
      description: 'Engineered for sub-10-second operator throughput, offline resilience, and live coordination with faculty organizers.',
      items: [
        {
          title: 'Dual-Store Mirrored Persistence',
          description: 'Transactional Supabase PostgreSQL storage paired with real-time background synchronization to Google Sheets via Google Service Account APIs.',
          badge: 'Dual-Store'
        },
        {
          title: 'Role-Based Desk Partitioning',
          description: 'Independent operator consoles with restricted scopes for Admins, Event Coordinators, Front Registration Desks, and Certificate Issuance Desks.',
          badge: 'RBAC'
        },
        {
          title: 'Pre-Event Spreadsheet Ingestion',
          description: 'Automated data normalizer using SheetJS (xlsx) to clean, validate, and merge bulk online registrations from disparate college forms into a unified schema.',
          badge: 'ETL'
        },
        {
          title: 'Real-Time Capacity Enforcement',
          description: 'Atomic event registration counters preventing venue overcrowding in laboratory workshops and competitive hackathons.',
          badge: 'Capacity Caps'
        }
      ]
    },
    outcomes: {
      summary: "Eliminated counter queues and manual data reconciliation during AIROX '26, providing real-time operational clarity for faculty and instant onboarding for visiting participants.",
      points: [
        'Handled live walk-in registrations seamlessly on the day of the symposium without downtime.',
        'Maintained perfect synchronization between physical desk entries and faculty Google Sheets.',
        'Prevented event overbooking through automatic capacity limit enforcement.'
      ]
    }
  },
  {
    id: 'callremind',
    slug: '/projects/callremind',
    title: 'CallRemind',
    kicker: 'Offline Voice Call Task Reminder for Android',
    tagline: 'Native Android reminder app that transforms scheduled tasks into incoming-call-style alerts and speaks them aloud via on-device Text-to-Speech.',
    category: 'Mobile',
    categoryLabel: 'Android / Native Mobile',
    period: '2026',
    status: 'Production Released',
    role: 'Android Engineer & System Architect',
    heroImage: '/assets/callremind-hero-wide.jpg',
    secondaryImage: '/assets/callremind-wide.jpg',
    aspectRatio: '16/9',
    liveUrl: 'https://github.com/mohanavelan-s/callremind/releases/latest',
    liveUrlLabel: 'Download APK',
    githubUrl: 'https://github.com/mohanavelan-s/callremind',
    summary: 'A native, offline-first Android reminder application engineered to make urgent tasks impossible to overlook. Instead of relying on passive status-bar notifications that get swiped away, CallRemind wakes the device screen with a dedicated full-screen Liquid Glass incoming call interface at the scheduled time, and once answered, reads the task message aloud in a clear voice using on-device Text-to-Speech (TTS). Built with Kotlin 2.2.10, Jetpack Compose, Room SQLite persistence, hardware RTC AlarmManager scheduling, and zero network dependencies.',
    problem: 'Conventional mobile notifications suffer from notification blindness: busy users reflexively swipe away alerts or miss silent badges while focused on work. Meanwhile, standard alarm clocks sound jarring sirens without conveying the context of the task, forcing users to unlock their phone, open an app, and decipher what was scheduled.',
    solution: 'Engineered an active, voice-first reminder experience that simulates an incoming phone call on the user’s device. By combining exact hardware alarm scheduling (AlarmManager.setAlarmClock), a short-lived foreground ringing service, lock-screen window overrides, and offline speech synthesis, CallRemind delivers audible, context-rich task briefings right when they are needed.',
    overviewNotes: 'Designed strictly as an on-device simulation on the user’s personal phone. CallRemind does not place cellular calls to external recipients or transmit any voice or task data over the internet.',
    architecture: {
      summary: 'Decoupled, local-first Android architecture pairing Jetpack Compose with a Room SQLite datastore, event-driven AlarmManager hardware wakeups, an isolated ringing service, and an offline Text-to-Speech audio controller.',
      flow: [
        {
          title: 'Compose UI & Liquid Glass Design',
          role: 'Interactive Presentation Layer',
          tech: 'Kotlin 2.2 · Jetpack Compose · Material 3 · Coroutines',
          description: 'Single-activity architecture rendering translucent frosted-glass cards, live voice waveforms, call controls, and dark/light adaptive theme palettes.'
        },
        {
          title: 'MVVM & Reactive State',
          role: 'Domain & State Orchestration',
          tech: 'ViewModel · StateFlow · collectAsStateWithLifecycle',
          description: 'Unidirectional data flow exposing UI states, managing bottom-sheet task creation steps, and observing active call session transitions.'
        },
        {
          title: 'Room Persistence & Boot Receiver',
          role: 'Offline Datastore & Rescheduling',
          tech: 'AndroidX Room 2.7 · SQLite · KSP · BroadcastReceiver',
          description: 'Stores task schedules, voice personas, and call logs locally. Automatically re-registers alarms on device restart via BOOT_COMPLETED receiver.'
        },
        {
          title: 'Hardware RTC Alarm Scheduler',
          role: 'Exact OS-Level Alarm Dispatch',
          tech: 'AlarmManager.setAlarmClock · PendingIntent · Doze Bypass',
          description: 'Schedules exact hardware RTC wakeups exempt from OS Doze deferrals and background execution limits, requiring zero background service execution while idle.'
        },
        {
          title: 'Foreground Ringing & Overlay',
          role: 'Lock-Screen Presentation & Ringing',
          tech: 'Foreground Service · MediaPlayback · RemoteViews · WakeLock',
          description: 'Short-lived service triggered at alarm time that acquires a transient wake lock, displays custom heads-up notifications, and launches full-screen call UI over lock screen.'
        },
        {
          title: 'Offline Speech & Telephony Guard',
          role: 'On-Device Audio & Interruption Engine',
          tech: 'Android TextToSpeech · AudioManager · TelephonyManager',
          description: 'Synthesizes speech across regional voices with utterance completion tracking. Detects active cellular calls to automatically hold reminder audio.'
        }
      ]
    },
    features: [
      {
        title: 'Full-Screen Incoming Call Experience',
        description: 'Presents a simulated incoming call overlay over the lock screen with caller avatars, ring cadence, and Answer, Decline, or Snooze actions.',
        badge: 'Core UI'
      },
      {
        title: 'Multi-Voice Offline TTS Studio',
        description: 'Features 6 distinct regional voice personas (US, UK, AU, IN) paired with configurable pitch (0.65x–1.35x) and speech rate (default 0.88x) using system voice packs.',
        badge: 'Speech'
      },
      {
        title: 'Utterance Completion Tracking',
        description: 'Wraps UtteranceProgressListener in Kotlin coroutines to ensure multi-loop announcements finish speaking full sentences without mid-speech cutoffs.',
        badge: 'Audio'
      },
      {
        title: 'Zero-Idle-Battery Alarm Scheduling',
        description: 'Leverages hardware RTC AlarmManager.setAlarmClock() to wake the phone only at the exact scheduled millisecond with no persistent background service.',
        badge: 'Battery'
      },
      {
        title: 'Smart Cellular Call Auto-Hold',
        description: 'Monitors AudioManager and TelephonyManager states to automatically pause reminder playback when a real SIM call is active, resuming when the call concludes.',
        badge: 'Telephony'
      },
      {
        title: 'Boot-Resilient SQLite Storage',
        description: 'Persists task reminders and call history in AndroidX Room, automatically re-arming all upcoming alarms upon system reboot.',
        badge: 'Offline'
      }
    ],
    technicalImplementation: {
      heading: 'Hardware-Backed Wakeups, Lock-Screen Presentation, and Telephony-Aware Audio Routing',
      description: 'Building a reliable incoming-call reminder on modern Android versions requires orchestrating strict background activity launch rules, exact alarm permissions, and audio focus arbitration.',
      points: [
        'Utilized AlarmManager.setAlarmClock() paired with AlarmClockInfo and PendingIntent to trigger exact-second wakeups without relying on battery-draining continuous background services.',
        'Configured MainActivity with setShowWhenLocked(true) and setTurnScreenOn(true), paired with ActivityOptions.MODE_BACKGROUND_ACTIVITY_START_ALLOWED on Android 14+ (API 34).',
        'Implemented IncomingCallRingingService under FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK with an automatic 45-second timeout and instant teardown upon user interaction.',
        'Integrated zero-permission AudioManager mode inspection and TelephonyManager call-state listeners to place reminders on hold when an external cellular call is detected.',
        'Architected OfflineCallAudioController using CompletableDeferred wrappers around UtteranceProgressListener.onDone to guarantee clean repeated audio playback loops.'
      ]
    },
    engineeringDecisions: [
      {
        title: 'AlarmManager.setAlarmClock() vs Persistent Background Service',
        choice: 'Hardware RTC AlarmClock Scheduling',
        rationale: 'Avoided running a persistent background service that would drain battery and be killed by aggressive OEM task-killers. setAlarmClock() is the official Android mechanism exempt from Doze mode.'
      },
      {
        title: 'On-Device TTS vs Cloud Speech APIs',
        choice: 'Android Native TextToSpeech Engine',
        rationale: 'Ensured 100% offline functionality, zero subscription or server costs, zero latency overhead, and complete user privacy without transmitting task details over the network.'
      },
      {
        title: 'Short-Lived Foreground Ringing Service',
        choice: 'Event-Driven Foreground Service with 45s Hard Limit',
        rationale: 'Complied with Android 14+ background execution policies by running a mediaPlayback foreground service only during active ringing, terminating the moment the user responds.'
      },
      {
        title: 'Utterance Completion Synchronization',
        choice: 'Coroutine CompletableDeferred Wrapper',
        rationale: 'Converted asynchronous, callback-heavy Android TTS APIs into structured suspend functions, preventing race conditions during speech replays or speed toggles.'
      }
    ],
    techStack: [
      {
        category: 'Language & Framework',
        skills: ['Kotlin 2.2.10', 'Jetpack Compose', 'Material Design 3', 'Coroutines', 'StateFlow']
      },
      {
        category: 'Android Architecture',
        skills: ['MVVM Pattern', 'ViewModel', 'Repository Pattern', 'collectAsStateWithLifecycle']
      },
      {
        category: 'Storage & Persistence',
        skills: ['AndroidX Room 2.7', 'SQLite Database', 'Google KSP 2.3.5', 'Type Converters']
      },
      {
        category: 'System & Scheduling',
        skills: ['AlarmManager.setAlarmClock', 'BroadcastReceiver', 'BOOT_COMPLETED', 'Foreground Service']
      },
      {
        category: 'Audio & Telephony',
        skills: ['Android TextToSpeech', 'UtteranceProgressListener', 'AudioManager', 'TelephonyManager']
      },
      {
        category: 'Tooling & Testing',
        skills: ['Gradle Kotlin DSL', 'AGP 9.1.1', 'Robolectric 4.16', 'JUnit 4.13', 'compileSdk 36']
      }
    ],
    deployment: {
      frontend: 'Native Android Application (API 24+ / Android 7.0 to 15)',
      backend: 'Zero Backend / 100% Offline Local Architecture',
      database: 'Embedded Room (SQLite) Datastore',
      details: 'Packaged as release APK (CallRemind-v1.0.0.apk) distributed via GitHub Releases with Gradle automated build tasks.'
    },
    metrics: [
      { label: 'Minimum Platform', value: 'Android 7.0+' },
      { label: 'Network Need', value: '100% Offline' },
      { label: 'Idle Background Drain', value: '0% (RTC Alarm)' },
      { label: 'Voice Personas', value: '6 Regional' }
    ],
    specializedSystem: {
      kicker: 'Audio & Telephony Subsystem',
      title: 'Voice Personas & Interruption Management',
      description: 'Engineering the voice synthesis pipeline and defensive telephony guards that allow CallRemind to sound natural and behave politely alongside real phone calls.',
      items: [
        {
          title: '6 Regional Voice Personas',
          description: 'Pre-mapped voice profiles across US, UK, Australian, and Indian English accents targeting offline system voice tokens with formant pitch modulation.',
          badge: 'TTS Personas'
        },
        {
          title: 'Defensive SIM Call Detection',
          description: 'Real-time monitoring of AudioManager audio modes and TelephonyManager call state to hold reminder ringing and speech when cellular calls are active.',
          badge: 'Telephony Guard'
        },
        {
          title: 'Utterance Completion Queue',
          description: 'Safety-timeout guarded CompletableDeferred coroutine bridge ensuring sentences are fully vocalized before starting repeat loops or chime cues.',
          badge: 'Audio Sync'
        },
        {
          title: 'Liquid Glass Waveform Canvas',
          description: 'Custom animated Canvas component drawing multi-harmonic sine waves synchronized to the active speech synthesis state.',
          badge: 'Waveform'
        }
      ]
    },
    outcomes: {
      summary: 'Built a native, offline-first reminder experience that combines precise alarm scheduling, a simulated incoming-call interface, and spoken task reminders in a single Android application.',
      points: [
        'Solves notification fatigue by presenting an unignorable, full-screen incoming call interface for urgent reminders.',
        'Speaks tasks aloud in natural cadence so users absorb reminders without reading text or unlocking their phone.',
        'Maintains complete user privacy with zero cloud servers, zero analytics tracking, and zero internet permissions required.',
        'Integrates cleanly with Android telephony systems, pausing automatically during actual phone calls.'
      ]
    },
    screenshots: [
      {
        image: '/assets/callremind-home.jpg',
        title: 'Dashboard & Active Reminders',
        subtitle: 'Scheduled Task Card & Categories',
        description: 'Main application dashboard displaying scheduled reminders with category filter pills (Personal, Work, Health, Urgent), one-tap testing triggers ("Call Now", "In 5s"), and voice persona badge.',
        tag: '01 · Home Dashboard'
      },
      {
        image: '/assets/callremind-incoming-call.jpg',
        title: 'Incoming Voice Call Screen',
        subtitle: 'Full-Screen Lock Overlay',
        description: 'Full-screen incoming call alert waking the device over the lock screen with glowing audio ring avatar, caller identity, task summary, and Answer / Decline / Snooze 5m controls.',
        tag: '02 · Incoming Call'
      },
      {
        image: '/assets/callremind-active-call.jpg',
        title: 'Connected Call & Voice Waveform',
        subtitle: 'Speech Synthesis & Mid-Call Controls',
        description: 'Active call screen featuring a dynamic multi-harmonic voice waveform, spoken task script, mid-call Replay, Hold, Speaker toggle, 0.88x speed adjustment, and "Complete Task & End Call" action.',
        tag: '03 · Active Call'
      },
      {
        image: '/assets/callremind-create-reminder.jpg',
        title: 'New Reminder Call Creation Sheet',
        subtitle: '3-Step Configuration Workflow',
        description: 'Modal creation workflow dividing task authoring into Task details, Scheduling date/time picker, and Voice customization, with Auto-Write script assistance and caller personas.',
        tag: '04 · Creation Flow'
      },
      {
        image: '/assets/callremind-empty-state.jpg',
        title: 'Zero-Scheduled Empty State',
        subtitle: '"All Quiet" Ambient Glass Card',
        description: 'Minimalist empty state rendered when all tasks are complete, offering a clean Liquid Glass interface with quick-action shortcut to schedule the next voice reminder.',
        tag: '05 · Empty State'
      }
    ]
  },
  {
    id: 'airox',
    slug: '/projects/airox',
    title: "AIROX '26",
    kicker: 'Digital Experience & Automated Registration Platform',
    tagline: 'Symposium digital portal paired with an automated Google Sheets and Apps Script registration workflow.',
    category: 'Automation',
    categoryLabel: 'Event Portal & Automation',
    period: '2025',
    status: 'Live & Operational',
    role: 'Lead Architect & Systems Engineer',
    heroImage: '/assets/airox.png',
    secondaryImage: '/assets/airox-wide.png',
    aspectRatio: '1768/889',
    liveUrl: 'https://airox.mvdev.in',
    githubUrl: 'https://github.com/mohanavelan-s/airox',
    summary: "The official web platform and automated registration workflow for AIROX '26, a national-level AI and technology symposium. Built with React for a responsive front-end experience, paired with Google Sheets API and Apps Script automation for zero-overhead event operations.",
    problem: 'College symposiums frequently encounter administrative bottlenecks with manual registration logging, payment matching, and slow distribution of attendee confirmation passes.',
    solution: 'Built an end-to-end automated workflow using Google Sheets and Apps Script that receives registrations, verifies payment entries, generates dynamic registration IDs, and dispatches confirmation emails automatically.',
    architecture: {
      summary: 'Lean serverless automation pipeline connecting a React web application with a spreadsheet-backed operational backend.',
      flow: [
        {
          title: 'Symposium Web Client',
          role: 'Event Discovery & Registration Form',
          tech: 'React · Tailwind CSS · Vercel',
          description: 'Responsive user interface presenting event tracks, schedules, rules, and participant registration inputs.'
        },
        {
          title: 'Automation Webhook',
          role: 'Serverless Endpoint',
          tech: 'Google Apps Script · Web App Handler',
          description: 'Processes incoming form submissions, handles concurrency lock checks, and generates unique participant IDs.'
        },
        {
          title: 'Spreadsheet Store',
          role: 'Synchronized Operational Datastore',
          tech: 'Google Sheets API · Real-Time View',
          description: 'Live organizer sheet storing verified participant records with automatic conditional formatting and category views.'
        },
        {
          title: 'Email Dispatcher',
          role: 'Automated Pass Delivery',
          tech: 'Gmail Script Service · HTML Templates',
          description: 'Triggers transactional confirmation emails with embedded attendee details upon successful registration.'
        }
      ]
    },
    features: [
      {
        title: 'Dynamic Registration ID Generator',
        description: 'Algorithmic generation of unique participant registration identifiers mapped to chosen symposium events.',
        badge: 'Logic'
      },
      {
        title: 'Automated Email Confirmation',
        description: 'Asynchronous HTML confirmation emails delivered to registrants with event details and confirmation codes.',
        badge: 'Automation'
      },
      {
        title: 'Real-Time Organizer Dashboard',
        description: 'Centralized Google Sheets datastore allowing organizers to view and filter registrant tallies by event track in real time.',
        badge: 'Operations'
      },
      {
        title: 'Zero-Maintenance Backend',
        description: 'Serverless execution model utilizing Google Cloud infrastructure with no monthly hosting or server maintenance costs.',
        badge: 'Architecture'
      }
    ],
    technicalImplementation: {
      heading: 'Serverless Event Automation Architecture',
      description: 'Engineered to handle symposium traffic and transactions reliably without recurring infrastructure expenses.',
      points: [
        'Used Google Apps Script LockService to prevent race conditions and ensure clean sequential ID generation during concurrent registrations.',
        'Implemented client-side input validation to prevent malformed submissions before hitting the Apps Script webhook.',
        'Created responsive HTML email templates with inline styling for universal rendering across mobile mail clients.',
        'Maintained structured spreadsheet columns for immediate organizer check-in lookups during the live event.'
      ]
    },
    engineeringDecisions: [
      {
        title: 'Google Apps Script vs Traditional Server',
        choice: 'Apps Script + Google Sheets API',
        rationale: 'Eliminated cloud hosting expenses while giving student volunteers and faculty coordinators a real-time, familiar spreadsheet dashboard.'
      },
      {
        title: 'Edge Deployment on Vercel',
        choice: 'React SPA on Vercel',
        rationale: 'Provided global CDN edge caching, sub-second initial asset delivery, and continuous deployment from Git.'
      },
      {
        title: 'Automated ID Generation',
        choice: 'Unique prefix + event-coded identifiers',
        rationale: 'Streamlined in-person check-in verification by encoding event category directly into the attendee ticket code.'
      }
    ],
    techStack: [
      {
        category: 'Frontend',
        skills: ['React', 'Tailwind CSS', 'Vite', 'Responsive Design']
      },
      {
        category: 'Automation & APIs',
        skills: ['Google Apps Script', 'Google Sheets API', 'Email Automation']
      },
      {
        category: 'Cloud & Hosting',
        skills: ['Vercel', 'Git']
      }
    ],
    deployment: {
      frontend: 'Vercel Edge Network',
      backend: 'Google Apps Script Web App',
      database: 'Google Sheets API Datastore',
      details: 'Completely serverless architecture with zero server maintenance overhead.'
    },
    metrics: [
      { label: 'Frontend', value: 'React / Vercel' },
      { label: 'Automation', value: 'Apps Script' },
      { label: 'Data Store', value: 'Google Sheets' },
      { label: 'Infra Spend', value: '$0 / Month' }
    ]
  },
  {
    id: 'zero-hour',
    slug: '/projects/zero-hour',
    title: 'Zero Hour Console',
    kicker: 'Event & AI Build-Sprint Operations System',
    tagline: 'Hackathon operations console featuring synchronized phase countdowns, role-based evaluation access, and offline registration support.',
    category: 'Systems',
    categoryLabel: 'Event Operations Console',
    period: '2025',
    status: 'Field-Tested',
    role: 'Lead Systems Developer',
    heroImage: '/assets/zero-hour.png',
    secondaryImage: '/assets/zero-hour-wide.png',
    aspectRatio: '1768/889',
    liveUrl: 'https://github.com/mohanavelan-s/spot-registration',
    githubUrl: 'https://github.com/mohanavelan-s/spot-registration',
    summary: 'A mission-critical event management console engineered for AIROX build sprints and collegiate hackathons. Provides synchronized countdown timers, role-based access for judges and organizers, theme allocation, and offline registration support to manage high-pressure events reliably.',
    problem: 'Live hackathons and build sprints require synchronized timer visibility across auditoriums, structured evaluation scoring for judging panels, and resilient registration workflows when venue internet fluctuates.',
    solution: 'Constructed an operations console featuring server-referenced countdown timers, role-based access control (RBAC), on-spot team registration queues with offline support, and dynamic theme allotment.',
    architecture: {
      summary: 'Resilient event management system prioritizing timer accuracy, role separation, and local state survival.',
      flow: [
        {
          title: 'Auditorium Display & Dashboard',
          role: 'Main Stage View',
          tech: 'React · Tailwind CSS · Fullscreen API',
          description: 'Large-scale projection interface showing active phase countdowns, theme reveals, and sprint milestones.'
        },
        {
          title: 'Timer Synchronization',
          role: 'Phase Countdown Controller',
          tech: 'Unix Epoch Deltas · Web Audio',
          description: 'Calculates remaining time using timestamp deltas to maintain accurate timer state across browser refreshes.'
        },
        {
          title: 'Role-Based Access Control',
          role: 'Operations & Judging',
          tech: 'RBAC · Secure Role Portals',
          description: 'Dedicated views allowing judges to evaluate projects on rubrics while organizers monitor event operations.'
        },
        {
          title: 'Offline Registration Queue',
          role: 'Local State Resilience',
          tech: 'Client Storage · Sync Logic',
          description: 'Enables on-spot participant onboarding during intermittent Wi-Fi, buffering records locally until network restores.'
        }
      ]
    },
    features: [
      {
        title: 'Synchronized Sprint Countdown',
        description: 'Accurate phase countdown with milestone triggers (Sprint Start, Checkpoint, Code Freeze) and audio alerts.',
        badge: 'Real-Time'
      },
      {
        title: 'Role-Based Access Control (RBAC)',
        description: 'Separation of concerns between administrators, judges, mentors, and participant display views.',
        badge: 'Security'
      },
      {
        title: 'Offline Registration Support',
        description: 'On-spot participant check-in operates smoothly during campus network interruptions using client state buffering.',
        badge: 'Resilience'
      },
      {
        title: 'Dynamic Theme Assignment',
        description: 'Controlled distribution of problem statements and tracks to participating teams.',
        badge: 'Logic'
      }
    ],
    technicalImplementation: {
      heading: 'Event Resilience Under Campus Constraints',
      description: 'Engineered specifically for live competition settings where reliability and network resilience are essential.',
      points: [
        'Used server-referenced timestamp deltas rather than standard interval counters to prevent time drift across displays.',
        'Built client-side data buffering to allow uninterrupted team check-ins even when venue connectivity drops.',
        'Synthesized audio alert tones natively using Web Audio API oscillators to avoid external audio asset loading.',
        'Designed high-contrast dark dashboard interfaces optimized for auditorium projectors.'
      ]
    },
    engineeringDecisions: [
      {
        title: 'Timestamp Deltas for Timers',
        choice: 'Server-referenced epoch calculations',
        rationale: 'Ensured that browser tab sleeping or reloads never desynchronize the sprint clock.'
      },
      {
        title: 'Client Storage Queue',
        choice: 'Offline-capable write buffer',
        rationale: 'Prevented lost registrations when volunteers onboard teams in congested Wi-Fi environments.'
      },
      {
        title: 'Native Audio Synthesis',
        choice: 'Web Audio API oscillator tones',
        rationale: 'Eliminated reliance on external MP3 audio CDNs during milestone countdown alarms.'
      }
    ],
    techStack: [
      {
        category: 'Frontend & UI',
        skills: ['React', 'Tailwind CSS', 'Web Audio API']
      },
      {
        category: 'State & Persistence',
        skills: ['Client State Buffering', 'RBAC Access', 'REST APIs']
      },
      {
        category: 'Deployment',
        skills: ['Vercel', 'Git']
      }
    ],
    deployment: {
      frontend: 'Vercel Edge Network',
      backend: 'REST API Service',
      database: 'Structured Datastore',
      details: 'Dual-display architecture for auditorium projection and volunteer operator terminal.'
    },
    metrics: [
      { label: 'Role Access', value: 'RBAC Enabled' },
      { label: 'Offline Support', value: 'Local Buffer' },
      { label: 'Timer Logic', value: 'Epoch Delta' },
      { label: 'Audio Engine', value: 'Web Audio API' }
    ]
  },
  {
    id: 'streak',
    slug: '/projects/streak',
    title: 'Streak',
    kicker: 'Offline-First Productivity Platform',
    tagline: 'Modern local-first personal productivity and habit application featuring Dexie.js (IndexedDB) live queries, Spring Boot 3 backend, and Model Context Protocol (MCP) AI integration.',
    category: 'Systems',
    categoryLabel: 'Offline-First Productivity System',
    period: '2025',
    status: 'Production Architecture',
    role: 'Lead Architect & Full-Stack Engineer',
    heroImage: '/assets/streak.png',
    secondaryImage: '/assets/streak-wide.png',
    aspectRatio: '16/9',
    liveUrl: 'https://github.com/mohanavelan-s',
    githubUrl: 'https://github.com/mohanavelan-s',
    summary: 'Streak is an original, production-grade full-stack personal productivity application. It unifies Projects, Tasks with Subtasks, Habits with Streak Calculations, and a Daily Plan Timeline into a single interface. Built on a strict local-first philosophy with client-side IndexedDB (Dexie.js), optional cloud synchronization, Spring Boot 3 backend, and an official Model Context Protocol (MCP) server.',
    problem: 'Many productivity apps impose mandatory login hurdles, depend entirely on active network connections, and suffer from sluggish loading spinners for basic daily task check-ins.',
    solution: 'Engineered a strict local-first architecture where creates, updates, and deletes write to client-side IndexedDB (Dexie.js) first. The UI updates in <16ms via reactive live queries, with an optional Outbox push/pull engine synchronizing changes to a Spring Boot & PostgreSQL backend.',
    architecture: {
      summary: 'Strict local-first client datastore with Dexie.js live queries paired with an Outbox synchronization engine, Spring Boot 3 backend, and MCP server.',
      flow: [
        {
          title: 'Frontend Client',
          role: 'UI & Reactive State',
          tech: 'React 19 · TypeScript · Tailwind CSS · TanStack Query',
          description: 'Distraction-free interface with Projects, Tasks, Habit heatmaps, and Timeline.'
        },
        {
          title: 'Local Primary Datastore',
          role: 'Client-First Persistence',
          tech: 'Dexie.js (IndexedDB) · Live Queries',
          description: 'All mutations persist locally to IndexedDB first with reactive live queries providing <16ms UI updates.'
        },
        {
          title: 'Outbox Sync Engine',
          role: 'Deterministic Reconciler',
          tech: 'Incremental Outbox · Conflict Resolution',
          description: 'Synchronizes mutations when authenticated using Delete-Wins and Last-Write-Wins deterministic conflict resolution.'
        },
        {
          title: 'Backend & MCP Server',
          role: 'Cloud Persistence & AI Agent Protocol',
          tech: 'Java 21 · Spring Boot 3.3.4 · PostgreSQL 16 · MCP SDK',
          description: 'Spring Security 6 with stateless JWT access tokens; official MCP server enables AI assistants to propose schedules.'
        }
      ]
    },
    features: [
      {
        title: 'Local-First Architecture',
        description: 'Zero network dependency: All mutations write to IndexedDB (Dexie.js) first with sub-16ms UI updates via reactive live queries.',
        badge: 'Local-First'
      },
      {
        title: 'Unified Productivity Model',
        description: 'Combines Projects, Tasks with Subtasks, Habits with streak calculations, and Daily Plan Timelines in one system.',
        badge: 'Productivity'
      },
      {
        title: 'Optional Cloud Synchronization',
        description: 'Incremental Outbox engine synchronizing changes to Spring Boot & PostgreSQL with Delete-Wins and Last-Write-Wins conflict rules.',
        badge: 'Sync Engine'
      },
      {
        title: 'Model Context Protocol (MCP) AI Server',
        description: 'Official MCP integration allowing AI agents (Claude, Gemini, Cursor) to safely read productivity state and propose daily schedules.',
        badge: 'MCP Protocol'
      }
    ],
    technicalImplementation: {
      heading: 'Local-First Engineering & Full-Stack System Design',
      description: 'Built upon strict software engineering standards across React 19, Java 21 LTS, Spring Boot 3, and AI agent protocol specifications.',
      points: [
        'Utilized Dexie.js with live query subscriptions to keep the React UI synchronized with IndexedDB in <16ms without network roundtrips.',
        'Engineered an incremental Outbox queue pattern with deterministic conflict resolution (Delete-Wins, Last-Write-Wins) for cloud synchronization.',
        'Implemented a Spring Boot 3.3.4 and PostgreSQL 16 backend using Flyway migrations, Spring Data JPA, and Spring Security 6.',
        'Created an official Model Context Protocol (MCP) server with Node.js and @modelcontextprotocol/sdk to interface with AI coding agents.'
      ]
    },
    engineeringDecisions: [
      {
        title: 'Client-Side IndexedDB as Primary Store',
        choice: 'Dexie.js (IndexedDB) first',
        rationale: 'Ensured that login is never mandatory and the application is fully operational offline with zero network latency.'
      },
      {
        title: 'Java 21 LTS & Spring Boot 3 Backend',
        choice: 'Spring Boot 3.3.4 + PostgreSQL 16',
        rationale: 'Provided robust enterprise concurrency, type-safe JPA persistence, and secure token authentication for cloud sync.'
      },
      {
        title: 'Model Context Protocol (MCP) Integration',
        choice: 'Official @modelcontextprotocol/sdk',
        rationale: 'Enabled AI tools and agents to inspect task workloads and propose daily scheduling adjustments safely under user authorization.'
      }
    ],
    techStack: [
      {
        category: 'Frontend & Client Store',
        skills: ['React 19', 'TypeScript', 'Dexie.js (IndexedDB)', 'Tailwind CSS', 'Zustand']
      },
      {
        category: 'Backend & Security',
        skills: ['Java 21 LTS', 'Spring Boot 3.3.4', 'Spring Security 6', 'PostgreSQL 16', 'Flyway']
      },
      {
        category: 'AI & Protocol',
        skills: ['Model Context Protocol (MCP)', '@modelcontextprotocol/sdk', 'Zod']
      },
      {
        category: 'DevOps & Testing',
        skills: ['Docker Compose', 'GitHub Actions', 'JUnit 5', 'Playwright']
      }
    ],
    deployment: {
      frontend: 'Client-First Offline Architecture',
      backend: 'Spring Boot Container Runtime',
      database: 'Client IndexedDB + Cloud PostgreSQL 16',
      details: 'Docker Compose environment provisioning Frontend, Backend, PostgreSQL, and MCP Server.'
    },
    metrics: [
      { label: 'UI Response', value: '<16ms' },
      { label: 'Storage Mode', value: 'Local-First' },
      { label: 'Backend Stack', value: 'Spring Boot 3' },
      { label: 'AI Protocol', value: 'MCP Ready' }
    ]
  },
  {
    id: 'new-digital-studio',
    slug: '/projects/new-digital-studio',
    title: 'New Digital Studio',
    kicker: 'Business Portfolio & Digital Presence',
    tagline: 'A digital storefront and service discovery platform transforming a long-established Tiruchirappalli photography studio and digital service center (Est. 2011) into a modern online presence.',
    category: 'Full-Stack',
    categoryLabel: 'Business Website · Digital Portfolio',
    period: '2026',
    status: 'Production Deployed',
    role: 'Built & Designed by Mohanavelan S',
    heroImage: '/assets/new-digital-studio-hero.jpg',
    aspectRatio: '16/9',
    liveUrl: 'https://www.newdigitalphotostudio.com',
    liveUrlLabel: 'Visit Live Website',
    githubUrl: 'https://github.com/mohanavelan-s/New-Digital-Studio',
    summary: 'New Digital Studio is a local photography and digital services business operating since 2011 in Tiruchirappalli, Tamil Nadu, India. The project transformed its traditional offline presence into a modern digital storefront—making services easier to discover, presenting the business with greater credibility, and giving customers a convenient way to explore offerings before visiting in person.',
    overviewHeading: 'Transforming an Offline Storefront Into a Digital Storefront',
    overviewNotes: 'New Digital Studio is a local photography and digital services business operating since 2011. The business offers a range of services, including passport photography, photo printing, photo restoration, framing, PAN card assistance, passport application services, and insurance consultation. The objective was to transform its traditional offline presence into a professional digital storefront—making its services easier to discover, presenting the business with greater credibility, and giving prospective customers a convenient way to understand what the studio offers before visiting in person. Rather than building a generic business website, the project focused on creating a digital representation of the studio\'s real-world services, identity, and customer experience.',
    clientMeta: {
      client: 'New Digital Studio',
      industry: 'Photography & Digital Services',
      location: 'Tiruchirappalli, Tamil Nadu, India',
      established: '2011',
      projectType: 'Business Website · Digital Portfolio · Service Discovery'
    },
    problemTitle: 'The Challenge',
    problem: 'The business primarily relied on its physical storefront and direct customer interactions to communicate its services, which created friction for prospective customers searching locally.',
    problemPoints: [
      'Limited online visibility for prospective customers searching for local services.',
      'No centralized digital platform showcasing the complete service offering.',
      'Customers needed to contact or visit the studio to understand service availability and requirements.',
      'The business lacked a modern, professional online presence that reflected its experience and credibility.',
      'Diverse services needed to be presented clearly without making the website feel cluttered or confusing.'
    ],
    solution: 'I designed and developed a responsive business portfolio website that serves as the studio\'s digital storefront. The website organizes the business\'s services into a clear, accessible interface—allowing visitors to explore photography, printing, documentation assistance, and other services in one place.',
    solutionHighlights: [
      'Prioritizes simplicity, readability, trust, and usability across different age groups.',
      'Structured content around real customer discovery workflows rather than unnecessary clutter.',
      'Clear English and Tamil storefront presentation with direct contact and location pathways.'
    ],
    architecture: {
      summary: 'Lightweight, responsive React and TypeScript frontend architecture deployed on Vercel Edge with pre-rendered service pages and clear storefront navigation.',
      flow: [
        {
          title: 'Hero & Storefront Identity',
          role: 'First Impression & Local Trust',
          tech: 'React · TypeScript · Tailwind CSS',
          description: 'Warm editorial header and hero showcasing the physical storefront at Oil Mill Bus Stop, Tiruchirappalli, bilingual toggle, and direct quick-action links.'
        },
        {
          title: 'Service Discovery & Categorization',
          role: 'Structured Catalog & Modals',
          tech: 'Categorized Filtering · Search · Service Detail Views',
          description: 'Organizes photography, printing, photo restoration, framing, PAN/passport assistance, and insurance consultation into clear, browsable categories.'
        },
        {
          title: 'Craft Gallery, Reviews & Location',
          role: 'Proof & Customer Conversion',
          tech: 'Responsive Web Layout · Direct Maps & Phone Links',
          description: 'Pairs visual craft plates and verified storefront context with opening hours, landmark directions, and friction-free inquiry pathways.'
        },
        {
          title: 'Edge Delivery & SEO Pre-Rendering',
          role: 'Fast Static Hosting & Local Search',
          tech: 'Vite · Static HTML Pre-Rendering · Vercel Edge',
          description: 'Streamlined Vite build workflow producing clean static assets, service-level metadata, canonical www.newdigitalphotostudio.com URLs, and fast load performance.'
        }
      ]
    },
    features: [
      {
        title: 'Service Discovery & Categorization',
        description: 'Organized the studio\'s offerings into intuitive categories, helping customers quickly identify relevant services without navigating an unnecessarily complicated interface.',
        badge: 'Discovery'
      },
      {
        title: 'Business Showcase',
        description: 'Created a professional digital presence that communicates the studio\'s history since 2011, expertise, services, and local identity.',
        badge: 'Identity'
      },
      {
        title: 'Responsive Design',
        description: 'Built an adaptable interface that provides a consistent browsing experience across desktops, tablets, and mobile devices.',
        badge: 'Responsive'
      },
      {
        title: 'Customer-Focused Information Architecture',
        description: 'Structured content around how actual customers discover and use the studio\'s services, prioritizing clarity over unnecessary functionality.',
        badge: 'Architecture'
      },
      {
        title: 'Contact & Customer Conversion',
        description: 'Integrated clear contact pathways that make it easier for prospective customers to enquire about services and connect with the business.',
        badge: 'Conversion'
      }
    ],
    showcaseSection: {
      kicker: 'Design Showcase',
      title: 'Live Storefront Interface & Pages',
      description: 'Full-width captures of www.newdigitalphotostudio.com in production, demonstrating structured service categorization, visual craft framing showcase, and direct walk-in location and contact details.',
      layout: 'wide'
    },
    screenshots: [
      {
        image: '/assets/new-digital-studio-services.png',
        title: 'Service Discovery & Categorized Directory',
        subtitle: 'Photography, Framing & Document Desk',
        description: 'Clear category tabs, instant service search, and clean cards showing turnaround timelines and service details without overwhelming the visitor.',
        tag: '01 · Services Directory'
      },
      {
        image: '/assets/new-digital-studio-gallery.png',
        title: 'Featured Work & Craft Gallery',
        subtitle: 'Framing, Portraiture & Photo Renewal',
        description: 'Editorial visual gallery highlighting handcrafted framing, portraiture, and restoration craft in a clean, approachable layout.',
        tag: '02 · Craft Gallery'
      },
      {
        image: '/assets/new-digital-studio-location.png',
        title: 'Location, Opening Hours & Direct Studio Counter',
        subtitle: 'Oil Mill Bus Stop · Tiruchirappalli',
        description: 'Walk-in landmark directions, opening hours, and direct WhatsApp, phone, and email conversion pathways tailored for neighborhood customers.',
        tag: '03 · Location & Contact'
      }
    ],
    technicalImplementation: {
      heading: 'Engineering & Implementation',
      description: 'Developed as a lightweight, modern web experience with a focus on maintainability, responsive behavior, and performance.',
      points: [
        'Clean frontend architecture built with React, TypeScript, Vite, and Tailwind CSS for fast loading and straightforward maintenance.',
        'Reusable component system organizing the hero, studio heritage overview, categorized service directory, gallery, FAQ, and location counter.',
        'Responsive layouts tailored cleanly for desktop, tablet, and mobile viewports—including quick thumb-friendly actions on mobile.',
        'Streamlined Vite build and static pre-rendering workflow deployed at www.newdigitalphotostudio.com for reliable search visibility and local discovery.'
      ]
    },
    decisionsKicker: 'Design Approach',
    decisionsTitle: 'Design & Development Decisions',
    engineeringDecisions: [
      {
        title: 'Minimal Visual Language & Visual Hierarchy',
        choice: 'Clean Editorial Typography + Generous Whitespace',
        rationale: 'Created a website that feels professional and trustworthy without losing the approachable character of a long-standing neighborhood business.'
      },
      {
        title: 'Structured Service Layouts Over Visual Clutter',
        choice: 'Categorized Service Cards + Clean Detail Views',
        rationale: 'Presented diverse services—spanning passport photography, printing, framing, restoration, PAN/passport filing, and insurance consultation—clearly for visitors of all age groups.'
      },
      {
        title: 'Lightweight Frontend Architecture',
        choice: 'React + TypeScript + Vite + Tailwind CSS',
        rationale: 'Kept the platform simple, fast, and maintainable for its core purpose as a dependable digital storefront and customer discovery portal.'
      },
      {
        title: 'Straightforward Navigation & Conversion',
        choice: 'Section-Based Nav + Direct WhatsApp, Call & Maps CTAs',
        rationale: 'Removed unnecessary steps so customers can check turnaround times, view location landmarks, and reach the studio immediately.'
      }
    ],
    techStack: [
      {
        category: 'Core Technologies',
        skills: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Modern Responsive Web Design']
      },
      {
        category: 'Design & UX',
        skills: ['Editorial Typography', 'Responsive Layouts', 'Information Architecture', 'Bilingual Storefront']
      },
      {
        category: 'Deployment & SEO',
        skills: ['Vercel Edge', 'Static Pre-Rendering', 'Custom Domain (www.newdigitalphotostudio.com)', 'Git']
      }
    ],
    deployment: {
      frontend: 'React + Vite Static App (Vercel Edge)',
      backend: 'Lightweight Static Architecture',
      database: 'Structured Typed Catalog Data',
      details: 'Live and deployed at www.newdigitalphotostudio.com with streamlined Vite build, static SEO pre-rendering, and continuous deployment from GitHub.'
    },
    metrics: [
      { label: 'Established', value: 'Since 2011' },
      { label: 'Location', value: 'Trichy, IN' },
      { label: 'Core Stack', value: 'React + TS' },
      { label: 'Deployment', value: 'Live Web' }
    ],
    outcomes: {
      kicker: 'Business Impact & Conclusion',
      title: 'Outcome',
      summary: 'A modern business portfolio that bridges the gap between a long-established local business and today\'s digital-first customer expectations.',
      conclusion: 'The result is not simply a website—it is a digital storefront designed around a real business, real services, and real customer needs.',
      points: [
        'Establishes a dedicated digital identity for New Digital Studio at www.newdigitalphotostudio.com.',
        'Replaces the limitations of an exclusively offline presence with an accessible, centralized online storefront.',
        'Makes photography, printing, restoration, framing, documentation assistance, and insurance consultation easy to discover.',
        'Supports customer discovery, brand credibility, and future digital growth while preserving local neighborhood trust.'
      ]
    }
  },
  {
    id: 'ai-ml',
    slug: '/projects/ai-ml',
    title: 'AI / ML Work',
    kicker: 'NLP, Transformers & Machine Learning Experimentation',
    tagline: 'Transformer fine-tuning using LoRA parameter-efficient adaptation, emotion classification, Tamil language modeling, and ML pipelines.',
    category: 'AI / ML',
    categoryLabel: 'Applied AI & ML Research',
    period: '2024 — Present',
    status: 'Research & Experimentation',
    role: 'AI & Data Science Researcher / Engineer',
    heroImage: '/assets/ml-work-portrait.png',
    secondaryImage: '/assets/ml-work.png',
    aspectRatio: '1024/1536',
    liveUrl: 'https://github.com/mohanavelan-s/emotion-sentiment-analysis',
    githubUrl: 'https://github.com/mohanavelan-s/emotion-sentiment-analysis',
    summary: 'Applied machine learning engineering and research in Natural Language Processing (NLP). Focuses on fine-tuning Transformer architectures, Parameter-Efficient Fine-Tuning (PEFT / LoRA), multi-class text emotion and sentiment classification, Tamil language tokenization exploration, and ML experimentation pipelines.',
    problem: 'Fine-tuning full parameter sets of large neural models demands significant compute resources and risks catastrophic forgetting. Additionally, low-resource Dravidian languages like Tamil face sub-optimal subword tokenization and limited curated training benchmarks.',
    solution: 'Implemented parameter-efficient fine-tuning pipelines utilizing LoRA (Low-Rank Adaptation) adapter layers to train targeted projection matrices, alongside dedicated Tamil text normalization and classification evaluation.',
    architecture: {
      summary: 'End-to-end machine learning experimentation pipeline from text preprocessing to calibrated model evaluation.',
      flow: [
        {
          title: 'Text Preprocessing & Tokenization',
          role: 'Data Pipeline',
          tech: 'Hugging Face Tokenizers · PyTorch Datasets',
          description: 'Text normalization, vocabulary auditing, and Byte-Pair Encoding (BPE) subword tokenization.'
        },
        {
          title: 'Transformer Backbone',
          role: 'Contextual Feature Extraction',
          tech: 'BERT / RoBERTa Architectures',
          description: 'Pre-trained attention mechanisms providing contextual linguistic representations.'
        },
        {
          title: 'Parameter-Efficient Fine-Tuning',
          role: 'LoRA Adaptation Layers',
          tech: 'PEFT · PyTorch · LoRA Adapters',
          description: 'Injects low-rank trainable decomposition matrices into attention projections while freezing foundation model weights.'
        },
        {
          title: 'Evaluation & Diagnostic Metrics',
          role: 'Calibration & Performance Audit',
          tech: 'Scikit-learn · Matplotlib · Seaborn',
          description: 'Confusion matrix analysis, classification reports (macro/weighted F1), loss curves, and validation benchmarks.'
        }
      ]
    },
    features: [
      {
        title: 'LoRA Parameter-Efficient Fine-Tuning',
        description: 'Trained Low-Rank Adaptation (LoRA) matrices for efficient domain fine-tuning without updating all model weights.',
        badge: 'PEFT / LoRA'
      },
      {
        title: 'Emotion & Sentiment Classification',
        description: 'Trained multi-class classification models to categorize text into affective states with calibrated output distributions.',
        badge: 'NLP'
      },
      {
        title: 'Tamil Language Model Exploration',
        description: 'Studied multilingual subword tokenization and sentiment classification challenges on low-resource Tamil script corpora.',
        badge: 'Dravidian NLP'
      },
      {
        title: 'Diagnostic Visualization & Evaluation',
        description: 'Generated confusion matrices, precision-recall metrics, and training loss curves to audit model performance.',
        badge: 'Evaluation'
      }
    ],
    technicalImplementation: {
      heading: 'Applied Deep Learning & Experimentation Pipelines',
      description: 'Structured experimentation workflows using PyTorch and Hugging Face to evaluate model convergence and classification accuracy.',
      points: [
        'Configured LoRA hyperparameters (rank r, alpha, dropout) across attention projection matrices to optimize compute efficiency.',
        'Built stratified training and validation splits to handle class imbalance across affective text datasets.',
        'Explored Tamil Unicode subword tokenization behavior to evaluate out-of-vocabulary token fragmentation.',
        'Computed comprehensive classification metrics (Precision, Recall, F1-Score, Confusion Matrix) using Scikit-learn.'
      ]
    },
    engineeringDecisions: [
      {
        title: 'LoRA vs Full Parameter Tuning',
        choice: 'Parameter-Efficient Fine-Tuning (PEFT/LoRA)',
        rationale: 'Substantially lowered memory and compute requirements during training while enabling modular adapter weight checkpoints.'
      },
      {
        title: 'Standardized Evaluation Benchmarks',
        choice: 'Macro and Weighted F1-scores',
        rationale: 'Ensured accurate assessment of model performance across minority emotional classes.'
      },
      {
        title: 'PyTorch & Hugging Face Stack',
        choice: 'Hugging Face Transformers + Native PyTorch',
        rationale: 'Provided broad support for modern attention architectures, tokenizers, and parameter-efficient tuning libraries.'
      }
    ],
    techStack: [
      {
        category: 'Deep Learning & NLP',
        skills: ['PyTorch', 'Transformers', 'PEFT', 'LoRA', 'Hugging Face']
      },
      {
        category: 'NLP Domains',
        skills: ['Emotion Classification', 'Sentiment Analysis', 'Tamil NLP', 'Tokenization']
      },
      {
        category: 'Data & Analytics',
        skills: ['Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Seaborn']
      },
      {
        category: 'Experimentation Tooling',
        skills: ['Jupyter', 'Python 3', 'Git']
      }
    ],
    deployment: {
      frontend: 'Interactive Evaluation Notebooks & Scripts',
      backend: 'PyTorch Model Inference',
      database: 'Structured CSV / JSON Benchmark Corpora',
      details: 'Reproducible training scripts and serialized model adapter checkpoints.'
    },
    metrics: [
      { label: 'Tuning Method', value: 'LoRA / PEFT' },
      { label: 'Task Domain', value: 'Emotion / NLP' },
      { label: 'Languages', value: 'English & Tamil' },
      { label: 'Core Framework', value: 'PyTorch' }
    ]
  }
];

export const getProjectBySlug = (slug: string): ProjectItem | undefined => {
  const clean = slug.startsWith('/') ? slug : `/${slug}`;
  return PROJECTS.find(
    (p) =>
      p.slug === clean ||
      p.id === clean.replace('/', '') ||
      p.id === clean.replace('/projects/', '') ||
      clean === `/projects/${p.id}` ||
      clean === `/${p.id}`
  );
};

export interface SecondaryProject {
  id: string;
  name: string;
  description: string;
  category: string;
  githubUrl: string;
  tech: string[];
}

export const SECONDARY_PROJECTS: SecondaryProject[] = [
  {
    id: 'crime-hotspot-prediction',
    name: 'crime-hotspot-prediction',
    description: 'Predictive modeling and spatial crime analysis using historical incident datasets in Python.',
    category: 'Machine Learning',
    githubUrl: 'https://github.com/mohanavelan-s/crime-hotspot-prediction',
    tech: ['Python', 'Scikit-learn', 'Spatial Analysis', 'Pandas']
  },
  {
    id: 'breast-cancer-prediction',
    name: 'breast-cancer-prediction',
    description: 'Supervised machine learning classification models for early diagnostic prediction and feature analysis.',
    category: 'Machine Learning',
    githubUrl: 'https://github.com/mohanavelan-s/breast-cancer-prediction',
    tech: ['Python', 'Machine Learning', 'Data Preprocessing', 'ROC-AUC']
  },
  {
    id: 'interview-prep',
    name: 'Interview_preparation',
    description: 'Technical interview preparation notes, core algorithmic patterns, and data structures practice in Java and Python.',
    category: 'Algorithms & Prep',
    githubUrl: 'https://github.com/mohanavelan-s/Interview_preparation',
    tech: ['Java', 'Python', 'Data Structures', 'Algorithms']
  },
  {
    id: 'temperature-monitoring',
    name: 'temperature-monitoring-system-wokwi-',
    description: 'IoT and embedded simulation for real-time temperature telemetry and sensor thresholds using Wokwi.',
    category: 'IoT & Systems',
    githubUrl: 'https://github.com/mohanavelan-s/temperature-monitoring-system-wokwi-',
    tech: ['C / C++', 'Wokwi Simulator', 'IoT Sensors', 'Telemetry']
  }
];

