import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export interface LiveMetrics {
  rps: string;
  p99: number;
  err: string;
  /** Normalized 0–1 series for the sparkline. */
  spark: number[];
}

const SPARK_LENGTH = 30;
const TICK_MS = 1600;

function seedSpark(): number[] {
  return Array.from({ length: SPARK_LENGTH }, (_, i) => 0.5 + 0.22 * Math.sin(i / 2.3));
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/**
 * Simulated live service metrics (req/s, p99, error rate) plus a rolling
 * sparkline series. Pauses ticking when the user prefers reduced motion.
 */
export function useLiveMetrics(): LiveMetrics {
  const reduceMotion = useReducedMotion();
  const [metrics, setMetrics] = useState<LiveMetrics>(() => ({
    rps: (4184).toLocaleString(),
    p99: 11,
    err: '0.02',
    spark: seedSpark(),
  }));

  useEffect(() => {
    if (reduceMotion) return;
    const id = window.setInterval(() => {
      const rps = 3950 + Math.round(Math.random() * 520);
      const p99 = 8 + Math.round(Math.random() * 9);
      const err = (0.01 + Math.random() * 0.05).toFixed(2);
      setMetrics((prev) => ({
        rps: rps.toLocaleString(),
        p99,
        err,
        spark: [...prev.spark.slice(1), clamp(rps / 5000, 0.1, 0.95)],
      }));
    }, TICK_MS);
    return () => window.clearInterval(id);
  }, [reduceMotion]);

  return metrics;
}
