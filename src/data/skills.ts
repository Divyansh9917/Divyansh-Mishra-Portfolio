import type { SkillCategory } from '@/types';

/**
 * Editable technology ecosystem configuration.
 * Add or remove skills here without touching UI components.
 * Deliberately avoids arbitrary percentage ratings.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    description: 'Core languages used for competitive programming, systems work, and web engineering.',
    accent: '#3B82F6',
    skills: [
      {
        name: 'C',
        category: 'languages',
        summary: 'Low-level programming fundamentals, pointers, and memory layout.',
        relatedTo: ['Operating Systems', 'C++'],
      },
      {
        name: 'C++',
        category: 'languages',
        summary: 'Primary language for DSA, STL, and timed competitive programming.',
        relatedTo: ['Data Structures & Algorithms', 'Object-Oriented Programming'],
      },
      {
        name: 'JavaScript',
        category: 'languages',
        summary: 'Full-stack language powering Node.js APIs, workers, and React UIs.',
        relatedTo: ['Node.js', 'React.js', 'Next.js'],
      },
      {
        name: 'TypeScript',
        category: 'languages',
        summary: 'Type-safe frontend and API contracts for maintainable codebases.',
        relatedTo: ['Next.js', 'React.js'],
      },
      {
        name: 'Python',
        category: 'languages',
        summary: 'Used for AI/ML services, remote-sensing pipelines, and backend APIs.',
        relatedTo: ['REST APIs', 'SQL'],
      },
      {
        name: 'SQL',
        category: 'languages',
        summary: 'Relational querying, schema modeling, indexing, and transactions.',
        relatedTo: ['DBMS', 'MongoDB'],
      },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    description: 'Responsive, high-contrast interfaces built with modern component architectures.',
    accent: '#22D3EE',
    skills: [
      {
        name: 'React.js',
        category: 'frontend',
        summary: 'Reusable component systems, hooks, and stateful dashboard views.',
        relatedTo: ['Next.js', 'Tailwind CSS', 'Socket.IO'],
      },
      {
        name: 'Next.js',
        category: 'frontend',
        summary: 'App Router architecture, optimized builds, and production deployments.',
        relatedTo: ['React.js', 'TypeScript'],
      },
      {
        name: 'HTML',
        category: 'frontend',
        summary: 'Semantic document structure and accessible markup.',
        relatedTo: ['CSS', 'React.js'],
      },
      {
        name: 'CSS',
        category: 'frontend',
        summary: 'Responsive grid/flex layouts, custom variables, and animations.',
        relatedTo: ['Tailwind CSS', 'HTML'],
      },
      {
        name: 'Tailwind CSS',
        category: 'frontend',
        summary: 'Utility-first design tokens for clean, consistent UI systems.',
        relatedTo: ['Next.js', 'React.js'],
      },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Realtime',
    description: 'Event-driven services, low-latency streaming, and reliable API design.',
    accent: '#60A5FA',
    skills: [
      {
        name: 'Node.js',
        category: 'backend',
        summary: 'Asynchronous services, background schedulers, and worker processes.',
        relatedTo: ['Express.js', 'Redis', 'Socket.IO'],
      },
      {
        name: 'Express.js',
        category: 'backend',
        summary: 'RESTful API layers with middleware validation and atomic DB flows.',
        relatedTo: ['Node.js', 'REST APIs', 'MongoDB'],
      },
      {
        name: 'REST APIs',
        category: 'backend',
        summary: 'Idempotent endpoints, status semantics, pagination, and auth guards.',
        relatedTo: ['Express.js', 'Computer Networks'],
      },
      {
        name: 'WebSockets',
        category: 'backend',
        summary: 'Bidirectional real-time feeds such as live Binance market streams.',
        relatedTo: ['Socket.IO', 'Computer Networks'],
      },
      {
        name: 'Socket.IO',
        category: 'backend',
        summary: 'Live observability updates for job state, workers, and metrics.',
        relatedTo: ['Node.js', 'WebSockets', 'React.js'],
      },
    ],
  },
  {
    id: 'infra',
    title: 'Databases & Infrastructure',
    description: 'Durable storage, message streaming, containerization, and collaborative workflows.',
    accent: '#8B5CF6',
    skills: [
      {
        name: 'MongoDB',
        category: 'infra',
        summary: 'Replica-set ACID transactions, sparse unique indexes, and outbox docs.',
        relatedTo: ['Node.js', 'Redis', 'System Design'],
      },
      {
        name: 'Redis',
        category: 'infra',
        summary: 'Redis Streams, Consumer Groups, PEL, XAUTOCLAIM, locks, and effect caches.',
        relatedTo: ['System Design', 'Docker', 'Node.js'],
      },
      {
        name: 'Docker',
        category: 'infra',
        summary: 'Multi-service Compose stacks, worker replicas, and isolated networks.',
        relatedTo: ['Redis', 'MongoDB', 'System Design'],
      },
      {
        name: 'Git',
        category: 'infra',
        summary: 'Branching workflows, history hygiene, and collaborative code reviews.',
        relatedTo: ['GitHub'],
      },
      {
        name: 'GitHub',
        category: 'infra',
        summary: 'Pull requests, issue tracking, and team collaboration workflows.',
        relatedTo: ['Git'],
      },
    ],
  },
  {
    id: 'cs-core',
    title: 'Core Computer Science',
    description: 'Foundational concepts that guide design decisions and problem solving.',
    accent: '#38BDF8',
    skills: [
      {
        name: 'Data Structures & Algorithms',
        category: 'cs-core',
        summary: 'Graphs, DP, greedy, trees, and complexity analysis in C++.',
        relatedTo: ['C++'],
      },
      {
        name: 'Object-Oriented Programming',
        category: 'cs-core',
        summary: 'Encapsulation, abstraction, polymorphism, and modular design.',
        relatedTo: ['C++', 'System Design'],
      },
      {
        name: 'DBMS',
        category: 'cs-core',
        summary: 'ACID properties, indexing, isolation levels, and schema normalization.',
        relatedTo: ['SQL', 'MongoDB'],
      },
      {
        name: 'Operating Systems',
        category: 'cs-core',
        summary: 'Processes, threads, scheduling, synchronization, and concurrency.',
        relatedTo: ['C', 'System Design'],
      },
      {
        name: 'Computer Networks',
        category: 'cs-core',
        summary: 'TCP/UDP, HTTP/HTTPS, WebSockets, and client-server communication.',
        relatedTo: ['WebSockets', 'REST APIs'],
      },
      {
        name: 'System Design',
        category: 'cs-core',
        summary: 'Outbox pattern, retries, idempotency, backpressure, and fault recovery.',
        relatedTo: ['Redis', 'MongoDB', 'Docker'],
      },
    ],
  },
];

export const allSkills = skillCategories.flatMap((category) => category.skills);
