import { useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';

/**
 * A restrained scroll reveal for headings and supporting copy.
 *
 * Deliberately not used on product grids: a wall of fading cards reads as a
 * template. Under reduced motion the content is rendered in its final state.
 */
export default function MotionReveal({
  children,
  as = 'div',
  delay = 0,
  y = 22,
  className,
  once = true,
}) {
  const reduceMotion = useReducedMotion();

  const Component = motion[as] ?? motion.div;

  const initial = useMemo(
    () => (reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y }),
    [reduceMotion, y],
  );

  const whileInView = useMemo(
    () => (reduceMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }),
    [reduceMotion],
  );

  const transition = useMemo(
    () =>
      reduceMotion
        ? { duration: 0 }
        : { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
    [reduceMotion, delay],
  );

  return (
    <Component
      className={className}
      initial={initial}
      whileInView={whileInView}
      viewport={{ once, amount: 0.25 }}
      transition={transition}
    >
      {children}
    </Component>
  );
}
