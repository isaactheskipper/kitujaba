import { useEffect, useRef, useState } from 'react';

/**
 * Continuous, scroll-scrubbed flavour scene.
 *
 * One passive scroll listener is coalesced into a single animation frame. It
 * writes a small set of numbers to the scene element as CSS custom properties;
 * the stylesheet turns those numbers into the crossfades. Nothing is latched to
 * a threshold, so slow, fast and reversed scrolling all resolve to the same
 * frame.
 *
 * The properties are namespaced by `prefix` (`hero` on the homepage, `flavour`
 * on the flavours page) so both scenes can use the same maths without sharing
 * class names:
 *
 *   --<prefix>-p              overall progress, 0..1
 *   --<prefix>-w0..wN-1       layer weights (sum to 1)
 *   --<prefix>-tw0..twN-1     text weights (short, sharper handoff)
 *   --<prefix>-y0..yN-1       per-layer drift
 *   --<prefix>-s0..sN-1       per-layer scale
 *
 * `enabled` is false for the reduced-motion still layout; the hook then does
 * nothing and leaves the active index at zero.
 *
 * @returns {number} the flavour index that is currently on screen.
 */
export default function useScrollFlavourScene({
  containerRef,
  sceneSelector,
  prefix,
  count,
  enabled = true,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeRef = useRef(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !enabled || count < 1) return undefined;

    const scene = container.querySelector(sceneSelector);
    if (!scene) return undefined;

    let frame = 0;
    let travel = 1;
    let stickyStart = 0;

    const clamp01 = (value) => Math.min(1, Math.max(0, value));
    const smoothstep = (value) => {
      const x = clamp01(value);
      return x * x * (3 - 2 * x);
    };

    const measure = () => {
      const sceneHeight = scene.getBoundingClientRect().height;
      const containerTop = container.getBoundingClientRect().top + window.scrollY;
      // Read the sticky offset rather than assuming it: the scene sits below
      // the header on every layout.
      const stickyTop = Number.parseFloat(window.getComputedStyle(scene).top) || 0;
      stickyStart = containerTop - stickyTop;
      travel = Math.max(1, container.offsetHeight - sceneHeight);
    };

    const setVar = (name, value) => scene.style.setProperty(`--${prefix}-${name}`, value);

    const update = () => {
      frame = 0;
      const progress = clamp01((window.scrollY - stickyStart) / travel);

      // Ground/bottle boundaries: an 18%-of-the-journey crossfade centred on
      // each step. The holds before, between and after the boundaries keep
      // every flavour legible while still letting the scene move.
      const half = 0.09;
      const boundaries = [];
      for (let i = 1; i < count; i += 1) {
        boundaries.push(smoothstep((progress - (i / count - half)) / (half * 2)));
      }

      const weights = [];
      let remaining = 1;
      for (let i = 0; i < count - 1; i += 1) {
        weights[i] = remaining * (1 - boundaries[i]);
        remaining *= boundaries[i];
      }
      weights[count - 1] = remaining;

      // Copy and words hand over in a shorter window, and their opacity is
      // raised to the fourth power so the two blocks are close to invisible at
      // the midpoint. The swap still sits on the same boundary; it reads as a
      // dissolve rather than a double exposure.
      const textHalf = 0.038;
      const textBoundaries = [];
      for (let i = 1; i < count; i += 1) {
        textBoundaries.push(
          smoothstep((progress - (i / count - textHalf)) / (textHalf * 2)),
        );
      }

      const textWeights = [];
      let entered = 1;
      for (let i = 0; i < count; i += 1) {
        const next = i < count - 1 ? textBoundaries[i] : 0;
        const inner = entered * (i < count - 1 ? 1 - textBoundaries[i] : 1);
        textWeights[i] = inner * inner * inner * inner;
        entered *= next;
      }

      setVar('p', progress.toFixed(4));
      for (let i = 0; i < count; i += 1) {
        // A small coordinated drift and scale: the incoming layer arrives from
        // just below, the outgoing layer leaves just above. It is driven by the
        // same weights as the opacity, so reversing reverses it exactly.
        const before = i > 0 ? boundaries[i - 1] : 1;
        const after = i < count - 1 ? boundaries[i] : 0;
        const y = 10 * (1 - before) - 10 * after;
        const s = 0.985 + 0.015 * weights[i];

        setVar(`w${i}`, weights[i].toFixed(4));
        setVar(`tw${i}`, textWeights[i].toFixed(4));
        setVar(`y${i}`, `${y.toFixed(2)}px`);
        setVar(`s${i}`, s.toFixed(4));
      }

      let nextIndex = 0;
      for (let i = 0; i < count - 1; i += 1) {
        if (boundaries[i] >= 0.5) nextIndex = i + 1;
      }
      if (activeRef.current !== nextIndex) {
        activeRef.current = nextIndex;
        setActiveIndex(nextIndex);
      }
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    const onResize = () => {
      measure();
      onScroll();
    };

    measure();
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    // Fonts and the sticky header can change the measured heights after the
    // first paint; re-measure rather than leaving the boundary slightly off.
    let observer;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => {
        measure();
        onScroll();
      });
      observer.observe(container);
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready
        .then(() => {
          measure();
          onScroll();
        })
        .catch(() => {});
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (frame) window.cancelAnimationFrame(frame);
      if (observer) observer.disconnect();
    };
  }, [containerRef, sceneSelector, prefix, count, enabled]);

  return activeIndex;
}
