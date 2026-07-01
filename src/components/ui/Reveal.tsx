import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { revealVariants } from '@/animations/variants';

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Render as this element type (default: div). */
  as?: 'div' | 'section';
}

/**
 * Wraps content in a calm fade-up that plays once when scrolled into view.
 * Falls back to a static container when reduced motion is requested.
 */
export function Reveal({ children, className, as = 'div' }: RevealProps) {
  const reduceMotion = useReducedMotion();
  const MotionTag = as === 'section' ? motion.section : motion.div;

  if (reduceMotion) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      variants={revealVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
    >
      {children}
    </MotionTag>
  );
}
