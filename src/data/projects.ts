import type { ProjectItem } from '@/types';

/**
 * Verified project catalog cross-checked against public repositories on
 * https://github.com/Divyansh9917
 */
export const projects: ProjectItem[] = [
  {
    id: 'resqmesh',
    index: '01',
    title: 'ResQMesh',
    subtitle: 'Distributed Job Scheduling & Self-Healing Platform',
    category: 'Distributed Systems',
    status: 'Flagship System',
    featured: true,
    flagship: 'resqmesh',
    accent: '#3B82F6',
    gradient: 'from-blue-600/20 via-cyan-500/10 to-transparent',
    description:
      'Fault-tolerant distributed job platform separating submission from dispatch via a Transactional Outbox, Redis Streams consumer groups, leased workers with fencing checks, DLQ replay, and an advisory AI Incident Copilot.',
    longDescription:
      'ResQMesh is built around Node.js services (API, independent Scheduler, and horizontally scalable Worker replicas), MongoDB 7.0 replica set (rs0), Redis 7 Streams (AOF), Socket.IO, and a Next.js observability dashboard—containerized with Docker Compose. Every critical state transition is designed for crash recovery without silent job loss or duplicate side effects.',
    architectureHighlights: [
      'MongoDB ACID transactions pair job creation/claiming with outbox_events so submissions survive Redis outages.',
      'Redis Streams (resqmesh:jobs:stream) with consumer group resqmesh-workers, PEL tracking, and XAUTOCLAIM recovery.',
      'Priority/FIFO dispatching with backpressure gating when XPENDING + pending outbox reaches MAX_PENDING_INFLIGHT.',
      'Worker heartbeats, leases, and fenced status updates ({ _id, status: "running", workerId, attempts }) block stale writes.',
      'Redis NX PX recovery lock (with Lua release), exponential backoff + 0–25% jitter, and DLQ stream (resqmesh:jobs:dlq).',
      'Idempotent side-effect ledger (SET NX EX) and safe transactional DLQ replay linked via replayedFromJobId.',
      'Socket.IO live observability (metrics, workers, jobs, events) plus advisory-only AI Incident Copilot with secret redaction.',
    ],
    technologies: [
      'Node.js',
      'Express.js',
      'MongoDB',
      'Redis Streams',
      'Socket.IO',
      'Next.js',
      'Docker',
      'Tailwind CSS',
    ],
    githubUrl: 'https://github.com/Divyansh9917/ResQMesh-Project',
    liveUrl: 'https://res-q-mesh-project.vercel.app',
    metrics: [
      { label: 'Streams', value: '3 Redis' },
      { label: 'Isolation', value: 'ACID + Outbox' },
      { label: 'Recovery', value: 'XAUTOCLAIM' },
    ],
  },
  {
    id: 'trade',
    index: '02',
    title: 'TRADE',
    subtitle: 'Full-Stack Real-Time BTC/USDT Trading Terminal',
    category: 'Full-Stack',
    status: 'Flagship App',
    featured: true,
    flagship: 'trade',
    accent: '#22D3EE',
    gradient: 'from-cyan-500/20 via-blue-500/10 to-transparent',
    description:
      'Proprietary trading terminal built on a decoupled monorepo with a fixed-grid desktop layout, TradingView Lightweight Charts, Binance WebSocket feeds, RSI & Moving Average indicators, Market/Limit orders, and Clerk authentication.',
    longDescription:
      'Engineered with a Next.js App Router fixed-grid terminal UI and an Express.js + MongoDB backend focused on atomic order execution and synchronized portfolio balances. Supports Delivery and Intraday modes, risk management with real-time PnL tracking, stateless JWT authentication via Clerk, and a community micro-CMS.',
    architectureHighlights: [
      'Decoupled client-server monorepo (Next.js frontend + Express.js/MongoDB trading engine backend).',
      'Fixed-grid terminal interface modeled after native desktop trading environments.',
      'Binance WebSocket integration paired with TradingView Lightweight Charts canvas rendering.',
      'Market and Limit order flows with Delivery and Intraday trading modes, RSI & Moving Average indicators.',
      'Real-time PnL and risk-management calculations with atomic balance synchronization in MongoDB.',
      'Stateless JWT authentication via Clerk plus a community micro-CMS.',
    ],
    technologies: [
      'Next.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Socket.IO',
      'WebSockets',
      'Clerk',
      'Tailwind CSS',
    ],
    githubUrl: 'https://github.com/Divyansh9917/TRADE',
    liveUrl: 'https://trade-seven-ruby.vercel.app',
    metrics: [
      { label: 'Feed', value: 'Binance WS' },
      { label: 'Orders', value: 'Market / Limit' },
      { label: 'Auth', value: 'Clerk JWT' },
    ],
  },
  {
    id: 'satquery-ai',
    index: '03',
    title: 'SatQuery AI',
    subtitle: 'Agentic Multimodal Remote-Sensing Assistant',
    category: 'AI / ML',
    status: 'Open Source',
    featured: false,
    accent: '#8B5CF6',
    gradient: 'from-violet-500/18 via-blue-500/8 to-transparent',
    description:
      'Query-driven vision-language AI platform for analyzing optical, cross-modal Optical + SAR, and bi-temporal satellite imagery through natural language.',
    longDescription:
      'Combines an agentic intent-routing orchestrator with specialized remote-sensing models: BLIP-2 (+ LoRA) for VQA and captioning, GroundingDINO for text-based region grounding, Siamese ResNet-18 + VLM for bi-temporal change detection, and CNN + spectral/backscatter fusion (NDVI/NDWI + VV/VH) for Optical-SAR analysis.',
    architectureHighlights: [
      'Visual Question Answering and detailed scene captioning powered by BLIP-2 + LoRA.',
      'Text-to-bounding-box region grounding via GroundingDINO.',
      'Bi-temporal change detection combining Siamese ResNet-18 change maps with VLM reasoning.',
      'Optical-SAR fusion across spectral indices (NDVI/NDWI) and backscatter channels (VV/VH).',
      'Rule-based + tool-registry agentic orchestrator producing auditable execution traces.',
    ],
    technologies: ['Python', 'TypeScript', 'Next.js', 'FastAPI', 'PyTorch', 'BLIP-2', 'GroundingDINO'],
    githubUrl: 'https://github.com/Divyansh9917/sat-query',
  },
  {
    id: 'private-search-engine',
    index: '04',
    title: 'Private Search Engine',
    subtitle: 'Privacy-Preserving Web Search Architecture',
    category: 'Distributed Systems',
    status: 'B.Tech Project',
    featured: false,
    accent: '#38BDF8',
    gradient: 'from-sky-500/16 via-indigo-500/8 to-transparent',
    description:
      'Privacy-preserving web search engine spanning crawling, content extraction, document indexing, search/ranking, a privacy layer, and an admin dashboard.',
    longDescription:
      'Developed as a B.Tech project with a modular backend and Docker Compose orchestration. Separates ingestion (Scrapy), metadata persistence (PostgreSQL), full-text indexing/ranking (OpenSearch), API delivery (FastAPI), and search/admin UI (React).',
    architectureHighlights: [
      'End-to-end crawling and content extraction pipeline built with Scrapy.',
      'Full-text document indexing and relevance ranking backed by OpenSearch.',
      'Relational persistence in PostgreSQL and FastAPI service layer.',
      'Dedicated privacy layer and React admin dashboard containerized via Docker Compose.',
    ],
    technologies: ['React', 'Python', 'FastAPI', 'Scrapy', 'PostgreSQL', 'OpenSearch', 'Docker'],
    githubUrl: 'https://github.com/Divyansh9917/private-search-engine',
  },
  {
    id: 'foodii',
    index: '05',
    title: 'Foodii',
    subtitle: 'Full-Stack Food Ordering Platform',
    category: 'Full-Stack',
    status: 'Live Demo',
    featured: false,
    accent: '#06B6D4',
    gradient: 'from-cyan-500/15 via-emerald-500/8 to-transparent',
    description:
      'Full-stack food delivery web application featuring RESTful ordering APIs, MongoDB persistence, Clerk authentication, and a responsive React interface.',
    longDescription:
      'Combines a React frontend styled with Tailwind CSS, an Express.js + Node.js API server, MongoDB database storage, and Clerk session management for browsing menus, managing orders, and handling authenticated user flows.',
    architectureHighlights: [
      'RESTful backend APIs built with Node.js and Express.js for orders and user interactions.',
      'MongoDB data layer paired with Clerk authentication for secure user sessions.',
      'Deployed live on Vercel with responsive UI components.',
    ],
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Clerk', 'Tailwind CSS'],
    githubUrl: 'https://github.com/Divyansh9917/Foodii',
    liveUrl: 'https://foodii-spch.vercel.app/',
  },
  {
    id: 'placeme',
    index: '06',
    title: 'PlaceMe',
    subtitle: 'Campus-to-Corporate Placement Portal',
    category: 'Full-Stack',
    status: 'Repository',
    featured: false,
    accent: '#6366F1',
    gradient: 'from-indigo-500/16 via-blue-500/8 to-transparent',
    description:
      'Campus placement portal connecting students, recruiters, and admins with job browsing, role posting, applicant review, and Dockerized local setup.',
    longDescription:
      'Built as the running Campus 2 Corporate interview-preparation project with a Java 17 / Spring Boot 3 REST backend, Spring Security + JWT auth, MySQL 8 database, React 18 + Vite frontend, and docker-compose + GitHub Actions CI.',
    architectureHighlights: [
      'Role-based workflows for Admin, Recruiter, and Student accounts.',
      'Java 17, Spring Boot 3, Spring Data JPA, Spring Security (JWT), and MySQL 8 backend.',
      'React 18 + Vite + React Router frontend with Docker Compose and GitHub Actions CI.',
    ],
    technologies: ['Java 17', 'Spring Boot', 'MySQL', 'React', 'Docker', 'JWT'],
    githubUrl: 'https://github.com/Divyansh9917/PlaceMe',
  },
  {
    id: 'soundscape',
    index: '07',
    title: 'Soundscape',
    subtitle: 'Web-Based Music Player',
    category: 'Frontend',
    status: 'Live Demo',
    featured: false,
    accent: '#0EA5E9',
    gradient: 'from-sky-500/15 via-violet-500/8 to-transparent',
    description:
      'Responsive web music player supporting playback controls (play, pause, skip, repeat), playlist management, and smooth UI transitions across audio formats.',
    longDescription:
      'Built with vanilla JavaScript, HTML, and CSS with JSON-driven albums and artists catalogs, deployed live on Vercel for both desktop and mobile listening.',
    architectureHighlights: [
      'JSON-driven artist and album library with custom audio player state controls.',
      'Play, pause, skip, repeat, and playlist management supporting MP3/WAV playback.',
      'Responsive layout engineered without heavy frontend frameworks.',
    ],
    technologies: ['JavaScript', 'HTML', 'CSS', 'Vercel'],
    githubUrl: 'https://github.com/Divyansh9917/Soundscape',
    liveUrl: 'https://spotify-clone-eta-three-34.vercel.app',
  },
  {
    id: 'protofos',
    index: '08',
    title: 'ProtoFos',
    subtitle: 'Official Event Platform — IIIT Bhagalpur',
    category: 'Frontend',
    status: 'Live Production',
    featured: false,
    accent: '#3B82F6',
    gradient: 'from-blue-500/18 via-indigo-500/8 to-transparent',
    description:
      'Production web platform for ProtoFos 2026 at IIIT Bhagalpur featuring rich interactive scroll sections, competition assets, and serverless backend endpoints.',
    longDescription:
      'Built with React, TypeScript, Vite, Tailwind CSS, and server/API handlers—hosted live on the institute domain protofos2026.iiitbh.ac.in.',
    architectureHighlights: [
      'Modern Vite + React + TypeScript frontend styled with Tailwind CSS.',
      'Rich media hero and scroll-driven storytelling modules for competitions and events.',
      'Deployed live on the official IIIT Bhagalpur subdomain.',
    ],
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Vercel'],
    githubUrl: 'https://github.com/Divyansh9917/ProtoFos',
    liveUrl: 'https://protofos2026.iiitbh.ac.in/',
  },
];

export const projectCategories = [
  'All',
  'Distributed Systems',
  'Full-Stack',
  'AI / ML',
  'Frontend',
] as const;
