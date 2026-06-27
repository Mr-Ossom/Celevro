/**
 * Smooth-scroll to a section using Lenis (if available) with a native fallback.
 *
 * @param {string} selector - CSS selector of the target element (e.g. '#collection')
 * @param {object} [options]
 * @param {number} [options.offset=-80] - Pixel offset from the top of the target
 */
export function scrollToSection(selector, { offset = -80 } = {}) {
  const target = document.querySelector(selector);
  if (!target) return;

  if (window.lenis) {
    window.lenis.scrollTo(target, { offset });
  } else {
    target.scrollIntoView({ behavior: 'smooth' });
  }
}
