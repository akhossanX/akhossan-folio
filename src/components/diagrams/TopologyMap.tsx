import { memo, useMemo } from 'react';
import { useReducedMotion } from 'framer-motion';
import { TOPOLOGY_EDGES, TOPOLOGY_NODES } from '@/data/portfolio';
import type { TopologyNode } from '@/types';
import { accentHex } from '@/theme/accent';
import { palette } from '@/theme/palette';

const NODE_W = 104;
const NODE_H = 44;
const VIEW_W = 760;
const VIEW_H = 430;

function edgePath(a: TopologyNode, b: TopologyNode): string {
  return `M ${a.x} ${a.y} L ${b.x} ${b.y}`;
}

/**
 * Live service topology. Pure SVG, scales fluidly via viewBox. Edges pulse,
 * packets travel along data paths, node health dots breathe. Animation is
 * suppressed when the user prefers reduced motion.
 */
function TopologyMapComponent() {
  const reduceMotion = useReducedMotion();
  const nodeById = useMemo(
    () => new Map(TOPOLOGY_NODES.map((node) => [node.id, node])),
    []
  );

  return (
    <svg
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      className="block w-full"
      role="img"
      aria-label="Live service topology: ingress and API gateway routing requests to a FastAPI backend, Redis cache, Kafka stream, Postgres and an analytical warehouse, with Prometheus scraping metrics."
    >
      {/* Edges */}
      {TOPOLOGY_EDGES.map((edge) => {
        const a = nodeById.get(edge.from);
        const b = nodeById.get(edge.to);
        if (!a || !b) return null;
        return (
          <path
            key={`${edge.from}-${edge.to}`}
            d={edgePath(a, b)}
            fill="none"
            stroke={`${accentHex[edge.accent]}${edge.dashed ? '70' : '55'}`}
            strokeWidth={1.3}
            strokeDasharray={edge.dashed ? '3 5' : undefined}
            className={edge.dashed ? 'animate-dash-flow motion-reduce:animate-none' : undefined}
          />
        );
      })}

      {/* Packets */}
      {!reduceMotion &&
        TOPOLOGY_EDGES.filter((edge) => edge.flow).map((edge, index) => {
          const a = nodeById.get(edge.from);
          const b = nodeById.get(edge.to);
          if (!a || !b) return null;
          return (
            <circle key={`packet-${edge.from}-${edge.to}`} r={3.2} fill={accentHex[edge.accent]}>
              <animateMotion
                dur={`${(2.2 + (index % 4) * 0.5).toFixed(1)}s`}
                begin={`${(index * 0.45).toFixed(2)}s`}
                repeatCount="indefinite"
                path={edgePath(a, b)}
              />
            </circle>
          );
        })}

      {/* Nodes */}
      {TOPOLOGY_NODES.map((node) => {
        const accent = accentHex[node.accent];
        const rx = node.x - NODE_W / 2;
        const ry = node.y - NODE_H / 2;
        return (
          <g key={node.id}>
            <rect
              x={rx}
              y={ry}
              width={NODE_W}
              height={NODE_H}
              rx={6}
              fill={palette.panelInset}
              stroke={`${accent}55`}
              strokeWidth={1}
            />
            <rect x={rx} y={ry} width={3} height={NODE_H} rx={1.5} fill={accent} />
            <circle
              cx={node.x + NODE_W / 2 - 8}
              cy={ry + 9}
              r={2.6}
              fill={accent}
              className="animate-pulse-node motion-reduce:animate-none"
            />
            <text
              x={rx + 12}
              y={ry + 20}
              fill={palette.textPrimary}
              fontFamily="'IBM Plex Mono', monospace"
              fontSize={10.5}
              fontWeight={500}
            >
              {node.label}
            </text>
            <text
              x={rx + 12}
              y={ry + 33}
              fill={palette.textMuted}
              fontFamily="'IBM Plex Mono', monospace"
              fontSize={8}
            >
              {node.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export const TopologyMap = memo(TopologyMapComponent);
