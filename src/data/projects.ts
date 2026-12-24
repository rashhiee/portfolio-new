export type ProjectCardType = "blueprint" | "server-blade";

export interface ProjectItem {
  id: string;
  title: string;
  tag: string;
  tagline: string;
  description: string;
  architecture: string;
  cardType: ProjectCardType;
  isFeatured: boolean;
  image: string;
  video?: string;
  services?: string[];
  dataLayer?: string[];
  techStack: string[];
  highlights: string[];
  githubUrl: string;
  liveUrl: string;
  systemMetrics?: {
    label: string;
    value: string;
  }[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "autospace",
    title: "AutoSpace",
    tag: "Featured Architecture",
    tagline: "Smart Parking Management Platform",
    image: "/images/projects/autospace.png",
    video: "/projects/Autospace-vedio.webm",
    description:
      "Smart parking management platform engineered with decoupled microservices for high-concurrency slot allocation, geospatial search, reservations, valet dispatch, and payment processing.",
    architecture: "Decoupled Microservices (API Gateway, Auth, Resource, Booking)",
    cardType: "blueprint",
    isFeatured: true,
    services: ["API Gateway", "Auth Service", "Resource Service", "Booking Service"],
    dataLayer: [
      "PostgreSQL + TypeORM (Relational/Booking Ledger)",
      "Redis (Distributed Cache & Locking)",
      "RabbitMQ AMQP (Asynchronous Event Bus)",
    ],
    techStack: [
      "Next.js 16",
      "TypeScript",
      "Node.js",
      "Express 5",
      "PostgreSQL",
      "TypeORM",
      "Redis",
      "RabbitMQ",
      "MapLibre GL",
      "Stripe",
      "Google OAuth",
      "JWT/RBAC",
    ],
    highlights: [
      "Microservices monorepo partitioned into API Gateway, Auth, Resource, and Booking services",
      "Geospatial parking discovery powered by MapLibre GL, react-map-gl, and GeoJSON queries",
      "Asynchronous event messaging with RabbitMQ and low-latency caching via Redis",
      "PostgreSQL persistence managed with TypeORM migrations across services",
      "Google OAuth + JWT authentication lifecycle with Role-Based Access Control (RBAC)",
      "Stripe checkout integration and automated booking schedules",
    ],
    githubUrl: "https://github.com/devxtra-community/autospace",
    liveUrl: "[ADD LINK]",
    systemMetrics: [
      { label: "Topology", value: "4 Microservices" },
      { label: "Event Bus", value: "RabbitMQ AMQP" },
      { label: "Data Layer", value: "Postgres + TypeORM + Redis" },
      { label: "Frontend", value: "Next.js 16 + MapLibre GL" },
    ],
  },
  {
    id: "souqrima",
    title: "Souqrima",
    tag: "E-Commerce Monorepo • CK Creatives",
    tagline: "Multi-Platform Cosmetics Commerce Platform",
    image: "/projects/Souqrima Beauty Devices Showcase.png",
    description:
      "Oman-focused cosmetics e-commerce platform built as a pnpm & Turborepo monorepo unifying a NestJS API & background worker, Next.js storefront, Vite admin portal, and Expo mobile app.",
    architecture: "Modular Monolith API + Outbox Worker + Multi-Client Monorepo",
    cardType: "blueprint",
    isFeatured: true,
    services: ["NestJS API", "Outbox Worker", "Next.js Storefront", "Admin Portal", "Expo Mobile"],
    dataLayer: [
      "Neon PostgreSQL 17 + Drizzle ORM",
      "Redis + BullMQ (Worker Queues)",
      "Cloudflare R2 (S3 Media Storage)",
    ],
    techStack: [
      "Next.js 16",
      "NestJS 11",
      "React Native (Expo)",
      "React + Vite",
      "TypeScript",
      "PostgreSQL",
      "Drizzle ORM",
      "Redis",
      "BullMQ",
      "Cloudflare R2",
      "Zustand",
      "TanStack Query",
    ],
    highlights: [
      "Full pnpm/Turborepo workspace sharing contracts across @souqrima/types, validation, api-client, and ui",
      "NestJS modular backend with 18+ domain modules including catalog, inventory, cart, checkout, orders, promotions, and audit",
      "Transactional outbox pattern with dedicated BullMQ worker process for media, search, and notifications",
      "Bilingual English/Arabic store setup with OMR minor-unit (baisa) pricing, Amwal Pay, and COD support",
      "Docker Compose setup with Drizzle forward migrations and OpenAPI specification checks",
    ],
    githubUrl: "https://github.com/ckwebdevelopmentteam/souqrima",
    liveUrl: "[ADD LINK]",
    systemMetrics: [
      { label: "Clients", value: "Web + Admin + Mobile" },
      { label: "Backend", value: "NestJS 11 + BullMQ Worker" },
      { label: "Database", value: "Neon Postgres 17 + Drizzle" },
      { label: "Storage", value: "Cloudflare R2" },
    ],
  },
  {
    id: "paalazhi",
    title: "Paalazhi OS",
    tag: "Operations System • Freelance",
    tagline: "Juice Shop & Restaurant Operating System",
    image: "/images/projects/paalazhi.jpg",
    description:
      "Custom internal management and POS operating system built for Palazhi Juice Shop—unifying table management, menu workflows, order lifecycle tracking, PDF/QR receipts, and WhatsApp integration.",
    architecture: "pnpm Monorepo (Next.js App Router + NestJS 11 API)",
    cardType: "server-blade",
    isFeatured: false,
    services: ["Next.js Web Console", "NestJS REST API", "WhatsApp Service"],
    dataLayer: ["Neon PostgreSQL + Prisma 7 (@prisma/adapter-pg)"],
    techStack: [
      "Next.js 16",
      "NestJS 11",
      "TypeScript",
      "Prisma 7",
      "Neon PostgreSQL",
      "TanStack Query",
      "Tailwind CSS v4",
      "Baileys WhatsApp",
      "PDFKit",
      "PM2",
    ],
    highlights: [
      "Modular NestJS API covering auth, menu, tables, orders, whatsapp, and health endpoints with Swagger docs",
      "WhatsApp integration powered by @whiskeysockets/baileys alongside PDFKit & QR code receipt generation",
      "Prisma 7 + Neon PostgreSQL persistence with Passport JWT auth and NestJS Throttler protection",
      "PM2 process orchestration and Docker Compose configuration for production deployment",
    ],
    githubUrl: "https://github.com/rashhiee/palazhi-os",
    liveUrl: "[ADD LINK]",
    systemMetrics: [
      { label: "Architecture", value: "Next.js 16 + NestJS 11" },
      { label: "Database", value: "Neon Postgres + Prisma 7" },
      { label: "Integrations", value: "WhatsApp + PDFKit + QR" },
    ],
  },
  {
    id: "flyora",
    title: "Flyora",
    tag: "Travel & CRM Platform • CK Creatives",
    tagline: "3-Tier Travel Platform & Coordinator Lead System",
    image: "/projects/Flyora Travel Homepage Display.png",
    description:
      "3-tier Turborepo platform for Flyora Tours & Travels combining an SEO-focused Next.js public storefront, a Fastify REST API, and a React/Vite staff coordinator portal with service-based lead pooling.",
    architecture: "3-Tier Turborepo (Next.js Web + Vite Admin + Fastify 5 API)",
    cardType: "blueprint",
    isFeatured: true,
    services: ["Public Website (Next.js)", "Coordinator Admin (Vite)", "Fastify REST API"],
    dataLayer: [
      "Neon PostgreSQL + Prisma ORM",
      "Cloudflare R2 (Public & Private Presigned Buckets)",
    ],
    techStack: [
      "Next.js 16",
      "Fastify 5",
      "React + Vite",
      "TypeScript",
      "Prisma",
      "Neon PostgreSQL",
      "Cloudflare R2",
      "TanStack Query",
      "Zustand",
      "Zod",
      "GSAP",
      "Caddy",
    ],
    highlights: [
      "Atomic service-based 'Take Lead' pool routing enquiries across Holidays, Visas, Flights, Special Fares, and Umrah coordinators",
      "Multi-item Quotation Builder with margin guard validation and tokenized public share links",
      "Dual Cloudflare R2 bucket topology: public CDN media and 15-minute presigned URLs for receipts and passports",
      "Hostinger VPS deployment via GitHub Actions, systemd services, and Caddy HTTPS reverse proxy",
    ],
    githubUrl: "https://github.com/ckwebdevelopmentteam/flyora",
    liveUrl: "https://admin.flyoratravels.com",
    systemMetrics: [
      { label: "Topology", value: "Next.js + Vite + Fastify" },
      { label: "Database", value: "Neon Postgres + Prisma" },
      { label: "Storage", value: "Cloudflare R2 Dual Bucket" },
      { label: "Infra", value: "Hostinger VPS + Caddy" },
    ],
  },
  {
    id: "shoebox",
    title: "Shoebox",
    tag: "E-Commerce System",
    tagline: "Full-Stack Footwear E-Commerce",
    image: "/images/projects/shoebox.png",
    video: "/projects/shoebox-vedio.mp4",
    description:
      "Full-stack footwear e-commerce platform featuring product and category management, shopping cart and order pipelines, admin dashboard controls, and session-based authentication.",
    architecture: "React Vite SPA + Express 5 REST API",
    cardType: "server-blade",
    isFeatured: false,
    dataLayer: ["MongoDB + Mongoose (Products, Categories, Cart, Orders, Users)"],
    techStack: [
      "React 19",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express 5",
      "MongoDB",
      "Mongoose",
      "Express Session",
      "Multer + Sharp",
    ],
    highlights: [
      "Dedicated public storefront, authenticated user account flows, and admin inventory management pages",
      "Express 5 backend with modular admin, user, and main route controllers",
      "Persistent server-side sessions backed by connect-mongo and bcrypt password hashing",
      "Image upload and optimization pipeline using Multer and Sharp",
    ],
    githubUrl: "https://github.com/rashhiee/shoebox",
    liveUrl: "[ADD LINK]",
    systemMetrics: [
      { label: "Stack", value: "React 19 + Express 5 + Mongo" },
      { label: "Auth", value: "Express Session + Bcrypt" },
      { label: "Media", value: "Multer + Sharp Pipeline" },
    ],
  },
  {
    id: "gulfsouq",
    title: "GulfSouq",
    tag: "Shopify OS 2.0 • CK Creatives",
    tagline: "GCC Imported Goods Shopify Storefront",
    image: "/projects/Gulf Souq iPhone mockup.png",
    description:
      "Shopify Online Store 2.0 e-commerce storefront serving Indian and NRI/Pravasi shoppers with authentic imported Gulf dates, chocolates, perfumes, and custom gift hampers.",
    architecture: "Shopify Online Store 2.0 (Liquid Sections, Blocks & Snippets)",
    cardType: "server-blade",
    isFeatured: false,
    dataLayer: ["Shopify Storefront Catalog, Cart & Locales"],
    techStack: [
      "Shopify Liquid",
      "Online Store 2.0",
      "JavaScript",
      "CSS3",
      "Technical SEO",
      "JSON-LD Schema",
      "WhatsApp Quick Order",
    ],
    highlights: [
      "Custom Pravasi Box hamper builder block (pravasi-box.liquid) and NRI-focused hero sections",
      "WhatsApp quick-order trigger (wa-buy.liquid) and express checkout snippet integrations",
      "Comprehensive codebase & technical SEO audit covering Core Web Vitals, bundle reduction, and localization fixes",
      "Structured data audit for Organization, FAQPage, and BreadcrumbList JSON-LD schemas",
    ],
    githubUrl: "https://github.com/ckwebdevelopmentteam/Gulfsouq",
    liveUrl: "https://gulfsouq.in",
    systemMetrics: [
      { label: "Platform", value: "Shopify OS 2.0 Liquid" },
      { label: "Custom Modules", value: "Pravasi Box + WA Quick Buy" },
      { label: "Scope", value: "Theme Dev & SEO Audit" },
    ],
  },
  {
    id: "defenseply",
    title: "DefensePly",
    tag: "Brand & Product Showcase • CK Creatives",
    tagline: "WPC & PVC Composite Building Materials Platform",
    image: "/projects/Defenseply website on a MacBook Pro.webp",
    description:
      "Corporate and product showcase web application built from a brand kit for DefensePly International LLP (AP Group), highlighting eco-friendly WPC and PVC boards, doors, and architectural applications.",
    architecture: "Modular Next.js 16 App Router Showcase + Local Media Pipeline",
    cardType: "server-blade",
    isFeatured: false,
    dataLayer: ["Structured JSON Catalogs (Products, Applications, Blog, FAQ)"],
    techStack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "GSAP",
      "Framer Motion",
      "Keen Slider",
      "Radix UI",
    ],
    highlights: [
      "Dynamic catalog routes for /products/[slug] and six /applications/[slug] architectural categories",
      "GSAP animated blog drawer, Keen Slider product carousels, inspiration gallery, and FAQ accordion",
      "Multi-region landing support (/ and /usa/) with local fonts and optimized product photography",
      "Automated Node.js test suite validating local media assets, navigation links, and anchor integrity",
    ],
    githubUrl: "https://github.com/ckwebdevelopmentteam/defenseply",
    liveUrl: "[ADD LINK]",
    systemMetrics: [
      { label: "Framework", value: "Next.js 16 + React 19" },
      { label: "Motion", value: "GSAP + Framer Motion + Keen Slider" },
      { label: "Routes", value: "Products, Applications, USA, Blog" },
    ],
  },
  {
    id: "rashie-ai-analyzer",
    title: "RashieAI Analyzer",
    tag: "VS Code Extension • Developer Safety",
    tagline: "AI Coding Agent Impact Analysis Engine",
    image: "",
    description:
      "VS Code extension and host-independent TypeScript analysis engine designed to evaluate and explain the impact of actions proposed by AI coding agents before developers accept them.",
    architecture: "pnpm Monorepo (Core Analysis Engine + VS Code Extension Adapter)",
    cardType: "blueprint",
    isFeatured: false,
    services: ["@rashie/core Engine", "VS Code Extension Layer", "Guard Console UI"],
    dataLayer: ["Local-First Deterministic Rule Registry & ImpactResult Contract"],
    techStack: [
      "TypeScript 5.7",
      "VS Code Extension API",
      "Node.js 24",
      "pnpm Workspaces",
      "Vitest 2",
      "ESLint 9",
      "HTML/CSS Guard Console",
    ],
    highlights: [
      "Host-independent @rashie/core engine decouples impact rules from editor APIs for standalone testing and multi-editor reuse",
      "Four-tier impact classification (LOW, INFO, REVIEW, CRITICAL) with explainable structured reasons",
      "Deterministic rule registry including DestructiveShellCommandRule (rm, dd, sudo patterns) with auto-approval disabled by default",
      "VS Code extension activation, status bar controller with 7 states, Guard Console preview, and Vitest unit tests",
    ],
    githubUrl: "https://github.com/rashhiee/RashieAI-analyzer",
    liveUrl: "[ADD LINK]",
    systemMetrics: [
      { label: "Platform", value: "VS Code Extension API 1.95+" },
      { label: "Engine", value: "@rashie/core (Host-Independent)" },
      { label: "Privacy", value: "100% Local-First Analysis" },
      { label: "Testing", value: "Vitest 2 Rule Suite" },
    ],
  },
];

export function getProjectById(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.id === slug);
}

export function getAllProjectSlugs(): string[] {
  return PROJECTS.map((p) => p.id);
}

export function getRelatedProjects(currentId: string, count: number = 3): ProjectItem[] {
  return PROJECTS.filter((p) => p.id !== currentId).slice(0, count);
}
