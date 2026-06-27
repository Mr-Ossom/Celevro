import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Custom hook that applies a GSAP scroll-triggered reveal animation to child elements.
 *
 * @param {object} [options]
 * @param {string} [options.childSelector] - Selector to query animated children inside the container (if omitted, direct children are animated)
 * @param {number} [options.y=60] - Starting Y offset
 * @param {number} [options.stagger=0.15] - Stagger between items
 * @param {number} [options.duration=1.2] - Animation duration
 * @param {string} [options.ease='power4.out'] - GSAP easing
 * @param {string} [options.start='top 75%'] - ScrollTrigger start position
 * @returns {{ sectionRef: React.RefObject, containerRef: React.RefObject }}
 */
export function useScrollReveal({
  childSelector,
  y = 60,
  stagger = 0.15,
  duration = 1.2,
  ease = 'power4.out',
  start = 'top 75%',
} = {}) {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const targets = childSelector
      ? container.querySelectorAll(childSelector)
      : container.children;

    const tween = gsap.fromTo(
      targets,
      { opacity: 0, y },
      {
        opacity: 1,
        y: 0,
        stagger,
        duration,
        ease,
        scrollTrigger: {
          trigger: sectionRef.current,
          start,
          toggleActions: 'play none none none',
        },
      }
    );

    return () => {
      if (tween.scrollTrigger) tween.scrollTrigger.kill();
      tween.kill();
    };
  }, [childSelector, y, stagger, duration, ease, start]);

  return { sectionRef, containerRef };
}
