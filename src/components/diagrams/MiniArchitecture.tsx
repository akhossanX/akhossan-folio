import { memo } from 'react';
import { useReducedMotion } from 'framer-motion';
import type { Accent } from '@/types';
import { accentHex } from '@/theme/accent';
import { palette } from '@/theme/palette';

interface MiniArchitectureProps {
  nodes: string[];
  accent: Accent;
}

const VIEW_W = 440;
const VIEW_H = 84;
const NODE_W = 84;
const MID_Y = 42;

/** Compact horizontal service chain with an animated packet. */
function MiniArchitectureComponent({ nodes, accent }: MiniArchitectureProps) {
  const reduceMotion = useReducedMotion();
  const gap = VIEW_W / nodes.length;
  const positions = nodes.map((label, index) => ({
    label,
    cx: gap * (index + 0.5),
  }));
  const flowPath = `M ${positions.map((p) => `${p.cx} ${MID_Y}`).join(' L ')}`;

  return (
    <svg
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      className="block w-full"
      role="img"
      aria-label={`Service chain: ${nodes.join(' to ')}`}
    >
      {positions.slice(0, -1).map((p, index) => (
        <line
          key={`edge-${index}`}
          x1={p.cx + NODE_W / 2}
          y1={MID_Y}
          x2={positions[index + 1].cx - NODE_W / 2}
          y2={MID_Y}
          stroke={palette.edge}
          strokeWidth={1.2}
        />
      ))}

      {!reduceMotion && (
        <circle r={3} fill={accentHex[accent]}>
          <animateMotion dur="3s" repeatCount="indefinite" path={flowPath} />
        </circle>
      )}

      {positions.map((p, index) => (
        <g key={`node-${index}`}>
          <rect
            x={p.cx - NODE_W / 2}
            y={26}
            width={NODE_W}
            height={32}
            rx={5}
            fill={palette.panelInset}
            stroke="#23303f"
            strokeWidth={1}
          />
          <text
            x={p.cx}
            y={45}
            fill={palette.textPrimary}
            fontFamily="'IBM Plex Mono', monospace"
            fontSize={9.5}
            textAnchor="middle"
          >
            {p.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

export const MiniArchitecture = memo(MiniArchitectureComponent);
