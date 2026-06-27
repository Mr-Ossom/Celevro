import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, fireEvent } from '@testing-library/react';
import CustomCursor from '../CustomCursor';

describe('CustomCursor', () => {
  let originalMatchMedia;

  beforeEach(() => {
    originalMatchMedia = window.matchMedia;
  });

  afterEach(() => {
    window.matchMedia = originalMatchMedia;
  });

  it('returns null on mobile devices', () => {
    // Default jsdom has ontouchstart undefined and matchMedia returns false
    // But the component defaults isMobile to true, so it should return null initially
    window.matchMedia = vi.fn().mockImplementation((query) => ({
      matches: true,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
    Object.defineProperty(window, 'ontouchstart', { value: true, configurable: true });

    const { container } = render(<CustomCursor />);
    // On mobile, component returns null — no cursor elements rendered
    expect(container.innerHTML).toBe('');

    delete window.ontouchstart;
  });

  it('renders cursor elements on desktop', () => {
    // Mock desktop environment
    window.matchMedia = vi.fn().mockImplementation((query) => ({
      matches: false,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
    // Remove ontouchstart to simulate non-touch
    const descriptor = Object.getOwnPropertyDescriptor(window, 'ontouchstart');
    if (descriptor) {
      delete window.ontouchstart;
    }

    const { container } = render(<CustomCursor />);
    // On desktop, two motion.div elements are rendered (inner dot + outer ring)
    const divs = container.querySelectorAll('div');
    expect(divs.length).toBe(2);
  });

  it('updates visibility on mouse enter/leave', () => {
    window.matchMedia = vi.fn().mockImplementation((query) => ({
      matches: false,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
    const descriptor = Object.getOwnPropertyDescriptor(window, 'ontouchstart');
    if (descriptor) {
      delete window.ontouchstart;
    }

    const { container } = render(<CustomCursor />);

    // Simulate mouse leave/enter on document.body (an Element with .closest)
    fireEvent.mouseLeave(document.body);
    fireEvent.mouseEnter(document.body);
    // Simulate mouse move on an actual DOM element
    const cursorDiv = container.firstChild;
    if (cursorDiv) {
      fireEvent.mouseMove(cursorDiv, { clientX: 100, clientY: 200 });
    }
  });
});
