import { palette } from '@/theme/palette';

interface SparklineProps {
  /** Normalized 0–1 values. */
  points: number[];
  width?: number;
  height?: number;
}

/** Tiny req/s sparkline for the status bar. */
export function Sparkline({ points, width = 120, height = 32 }: SparklineProps) {
  if (points.length < 2) return null;
  const coords = points
    .map((value, index) => {
      const x = (index / (points.length - 1)) * width;
      const y = height - value * (height - 6);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <svg
      width={width}
      height={height - 10}
      viewBox={`0 0 ${width} ${height}`}
      className="overflow-visible"
      aria-hidden="true"
    >
      <polyline
        points={coords}
        fill="none"
        stroke={palette.accent.green}
        strokeWidth={1.4}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}
