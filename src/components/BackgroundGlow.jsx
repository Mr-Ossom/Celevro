/**
 * Reusable ambient background glow element used across multiple sections.
 * Accepts Tailwind utility classes for size, color, blur, and positioning.
 */
export default function BackgroundGlow({ className = '' }) {
  return (
    <div
      className={`absolute pointer-events-none rounded-full ${className}`}
    />
  );
}
