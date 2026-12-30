'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  AlertTriangle,
  Bot,
  Cpu,
  Database,
  Layers,
  RefreshCw,
  Send,
  Server,
  ShieldCheck,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface ArchNode {
  id: string;
  label: string;
  sublabel: string;
  category: string;
  accent: string;
  icon: typeof Server;
  x: number;
  y: number;
  responsibility: string;
  guarantees: string[];
}

const NODES: ArchNode[] = [
  {
    id: 'client',
    label: 'Client Request',
    sublabel: 'POST /api/jobs',
    category: 'Ingress',
    accent: '#60A5FA',
    icon: Send,
    x: 68,
    y: 120,
    responsibility:
      'Submits jobs with an optional Idempotency-Key header or body field so duplicate network retries never enqueue duplicate work.',
    guarantees: ['Sparse unique index deduplication', 'Instant 202 accepted response'],
  },
  {
    id: 'api',
    label: 'API Layer',
    sublabel: 'Express 5 + Socket.IO',
    category: 'Control Plane',
    accent: '#3B82F6',
    icon: Server,
    x: 205,
    y: 120,
    responsibility:
      'Validates payloads, executes atomic job + outbox writes in MongoDB, serves replay/audit routes, and broadcasts live Socket.IO updates.',
    guarantees: ['Safe transactional DLQ replay', 'Zero idle polling when disconnected'],
  },
  {
    id: 'mongo',
    label: 'MongoDB rs0',
    sublabel: 'Jobs + Outbox',
    category: 'Source of Truth',
    accent: '#22D3EE',
    icon: Database,
    x: 345,
    y: 65,
    responsibility:
      'Replica-set ACID transactions atomically persist jobs alongside outbox_events so submissions survive even a temporary Redis outage.',
    guarantees: ['Transactional Outbox pattern', 'Audit trail & replayedFromJobId'],
  },
  {
    id: 'scheduler',
    label: 'Scheduler',
    sublabel: 'Dispatch + Recovery',
    category: 'Coordinator',
    accent: '#8B5CF6',
    icon: RefreshCw,
    x: 345,
    y: 175,
    responsibility:
      'Dispatches priority/FIFO jobs with backpressure gating, acquires Redis recovery locks (NX PX + Lua), and sweeps abandoned PEL entries via XAUTOCLAIM.',
    guarantees: ['Backpressure via MAX_PENDING_INFLIGHT', 'Hard worker-crash detection'],
  },
  {
    id: 'redis',
    label: 'Redis Streams',
    sublabel: 'Group · PEL · Locks',
    category: 'Broker',
    accent: '#06B6D4',
    icon: Layers,
    x: 492,
    y: 120,
    responsibility:
      'Hosts resqmesh:jobs:stream, resqmesh:events:stream, and resqmesh:jobs:dlq with AOF persistence, consumer groups, and idempotent effect keys.',
    guarantees: ['Consumer group: resqmesh-workers', 'SET NX EX side-effect cache'],
  },
  {
    id: 'workers',
    label: 'Worker Pool',
    sublabel: 'Replicas W1–W3',
    category: 'Execution',
    accent: '#3B82F6',
    icon: Cpu,
    x: 640,
    y: 65,
    responsibility:
      'Stateless horizontal worker replicas renew job leases via heartbeats and guard writes with fencing checks ({ _id, status: "running", workerId, attempts }).',
    guarantees: ['Lease + heartbeat renewal', 'Fencing prevents stale overwrites'],
  },
  {
    id: 'dlq',
    label: 'Retry & DLQ',
    sublabel: 'Backoff + Jitter',
    category: 'Resilience',
    accent: '#F59E0B',
    icon: AlertTriangle,
    x: 640,
    y: 175,
    responsibility:
      'Applies exponential backoff with 0–25% jitter on transient errors and isolates permanent or exhausted failures in resqmesh:jobs:dlq.',
    guarantees: ['Exponential backoff + jitter', 'Non-destructive DLQ replay'],
  },
  {
    id: 'dashboard',
    label: 'Live Dashboard',
    sublabel: 'Next.js + Socket.IO',
    category: 'Observability',
    accent: '#22D3EE',
    icon: Activity,
    x: 785,
    y: 65,
    responsibility:
      'Streams metrics:update, workers:update, jobs:refresh, and job:event updates in real time for operational visibility.',
    guarantees: ['Live cluster telemetry', 'DLQ & incident inspection'],
  },
  {
    id: 'copilot',
    label: 'AI Copilot',
    sublabel: 'Advisory Evidence',
    category: 'Intelligence',
    accent: '#A78BFA',
    icon: Bot,
    x: 785,
    y: 175,
    responsibility:
      'Correlates MongoDB job, attempt, worker, and outbox evidence with secret redaction and 2 KB payload capping. Works offline via deterministic rules.',
    guarantees: ['Secret redaction & strict JSON', 'Read-only advisory boundaries'],
  },
];

interface ArchEdge {
  from: string;
  to: string;
  normal?: boolean;
  recovery?: boolean;
  label?: string;
}

const EDGES: ArchEdge[] = [
  { from: 'client', to: 'api', normal: true },
  { from: 'api', to: 'mongo', normal: true, label: 'ACID Tx' },
  { from: 'mongo', to: 'scheduler', normal: true, recovery: true },
  { from: 'scheduler', to: 'redis', normal: true, recovery: true, label: 'XADD' },
  { from: 'redis', to: 'workers', normal: true, recovery: true, label: 'XREADGROUP' },
  { from: 'workers', to: 'dlq', recovery: true },
  { from: 'redis', to: 'dlq', recovery: true },
  { from: 'workers', to: 'dashboard', normal: true },
  { from: 'dlq', to: 'copilot', recovery: true },
  { from: 'mongo', to: 'dashboard', normal: true },
  { from: 'scheduler', to: 'copilot', recovery: true },
];

/**
 * Interactive system-design visualizer for ResQMesh.
 * Supports hovering/clicking nodes and toggling between normal dispatch
 * and simulated worker-crash recovery paths.
 */
export function ResQMeshArchitecture() {
  const [selectedId, setSelectedId] = useState<string>('redis');
  const [mode, setMode] = useState<'normal' | 'recovery'>('normal');

  const nodeMap = new Map(NODES.map((n) => [n.id, n]));
  const activeNode = nodeMap.get(selectedId) ?? NODES[0];
  const ActiveIcon = activeNode.icon;

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#060911]/90 p-4 sm:p-5">
      {/* Diagram toolbar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-300">
            Interactive System Architecture
          </span>
        </div>

        <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1">
          <button
            type="button"
            onClick={() => setMode('normal')}
            className={cn(
              'rounded-full px-3 py-1 font-mono text-[10px] transition-colors',
              mode === 'normal'
                ? 'bg-blue-500/25 text-white'
                : 'text-slate-400 hover:text-white'
            )}
          >
            Normal Dispatch
          </button>
          <button
            type="button"
            onClick={() => setMode('recovery')}
            className={cn(
              'rounded-full px-3 py-1 font-mono text-[10px] transition-colors',
              mode === 'recovery'
                ? 'bg-amber-500/20 text-amber-200'
                : 'text-slate-400 hover:text-white'
            )}
          >
            Simulate Crash Recovery
          </button>
        </div>
      </div>

      {/* Responsive SVG canvas */}
      <div className="overflow-x-auto pb-1">
        <svg
          viewBox="0 0 860 242"
          className="h-auto min-w-[680px] w-full select-none"
          role="img"
          aria-label="ResQMesh distributed job scheduling architecture diagram"
        >
          <defs>
            <marker
              id="arrow-blue"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#3B82F6" />
            </marker>
            <marker
              id="arrow-amber"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#F59E0B" />
            </marker>
          </defs>

          {/* Subtle blueprint dots */}
          <pattern
            id="resq-dots"
            x="0"
            y="0"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1" cy="1" r="0.8" fill="rgba(255,255,255,0.05)" />
          </pattern>
          <rect width="860" height="242" fill="url(#resq-dots)" rx="12" />

          {/* Edges + animated packets */}
          {EDGES.map((edge, idx) => {
            const from = nodeMap.get(edge.from);
            const to = nodeMap.get(edge.to);
            if (!from || !to) return null;

            const isHighlighted =
              mode === 'recovery' ? Boolean(edge.recovery) : Boolean(edge.normal);
            const strokeColor =
              mode === 'recovery' && edge.recovery ? '#F59E0B' : '#3B82F6';

            const dx = to.x - from.x;
            const dy = to.y - from.y;
            const dist = Math.hypot(dx, dy) || 1;
            const pad = 42;
            const sx = from.x + (dx / dist) * pad;
            const sy = from.y + (dy / dist) * (pad * 0.65);
            const ex = to.x - (dx / dist) * pad;
            const ey = to.y - (dy / dist) * (pad * 0.65);
            const pathD = `M ${sx} ${sy} L ${ex} ${ey}`;

            return (
              <g key={`${edge.from}-${edge.to}`}>
                <path
                  d={pathD}
                  fill="none"
                  stroke={isHighlighted ? strokeColor : 'rgba(148,163,184,0.16)'}
                  strokeWidth={isHighlighted ? 1.8 : 1}
                  strokeDasharray={isHighlighted ? '5 4' : '2 4'}
                  markerEnd={
                    isHighlighted
                      ? mode === 'recovery' && edge.recovery
                        ? 'url(#arrow-amber)'
                        : 'url(#arrow-blue)'
                      : undefined
                  }
                />
                {isHighlighted && (
                  <motion.circle
                    r="3.2"
                    fill={mode === 'recovery' ? '#FBBF24' : '#22D3EE'}
                    initial={{ cx: sx, cy: sy, opacity: 0 }}
                    animate={{
                      cx: [sx, ex],
                      cy: [sy, ey],
                      opacity: [0, 1, 1, 0],
                    }}
                    transition={{
                      duration: 1.9 + (idx % 3) * 0.35,
                      repeat: Infinity,
                      delay: idx * 0.22,
                      ease: 'linear',
                    }}
                  />
                )}
              </g>
            );
          })}

          {/* Component nodes */}
          {NODES.map((node) => {
            const isSelected = node.id === activeNode.id;
            const isCrashedWorker = mode === 'recovery' && node.id === 'workers';
            return (
              <g
                key={node.id}
                transform={`translate(${node.x - 56}, ${node.y - 26})`}
                onMouseEnter={() => setSelectedId(node.id)}
                onClick={() => setSelectedId(node.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId(node.id);
                  }
                }}
                aria-label={`${node.label}: ${node.sublabel}`}
              >
                <rect
                  width="112"
                  height="52"
                  rx="11"
                  fill={isSelected ? 'rgba(17, 24, 39, 0.96)' : 'rgba(11, 13, 18, 0.92)'}
                  stroke={
                    isCrashedWorker
                      ? '#F59E0B'
                      : isSelected
                      ? node.accent
                      : 'rgba(255,255,255,0.12)'
                  }
                  strokeWidth={isSelected || isCrashedWorker ? 1.8 : 1}
                />
                <circle
                  cx="14"
                  cy="18"
                  r="3.2"
                  fill={isCrashedWorker ? '#F59E0B' : node.accent}
                />
                <text
                  x="23"
                  y="21"
                  fill="#F8FAFC"
                  fontSize="10.5"
                  fontWeight="600"
                  fontFamily="var(--font-inter), sans-serif"
                >
                  {node.label}
                </text>
                <text
                  x="12"
                  y="38"
                  fill="#94A3B8"
                  fontSize="8.8"
                  fontFamily="var(--font-jetbrains-mono), monospace"
                >
                  {isCrashedWorker ? 'Lease Expired → Claim' : node.sublabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected node explanation inspector */}
      <div className="mt-4 flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 sm:flex-row sm:items-start">
        <div className="flex items-start gap-3">
          <span
            className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10"
            style={{
              backgroundColor: `${activeNode.accent}18`,
              color: activeNode.accent,
            }}
          >
            <ActiveIcon className="h-4 w-4" />
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="text-sm font-semibold text-white">
                {activeNode.label}
              </h4>
              <span className="rounded-full border border-white/10 px-2 py-0.5 font-mono text-[10px] text-slate-400">
                {activeNode.category}
              </span>
              {mode === 'recovery' && (
                <span className="rounded-full border border-amber-400/30 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] text-amber-300">
                  Recovery Trace Active
                </span>
              )}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              {activeNode.responsibility}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap gap-2 sm:flex-col sm:items-end">
          {activeNode.guarantees.map((guarantee) => (
            <span
              key={guarantee}
              className="inline-flex items-center gap-1.5 rounded-full border border-cyan-accent/20 bg-cyan-accent/[0.06] px-2.5 py-1 font-mono text-[10px] text-cyan-200"
            >
              <ShieldCheck className="h-3 w-3 text-cyan-accent" />
              {guarantee}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
