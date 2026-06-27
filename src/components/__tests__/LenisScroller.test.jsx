import { describe, it, expect, vi, afterEach } from 'vitest';
import { render } from '@testing-library/react';
import LenisScroller from '../LenisScroller';

// Mock Lenis
const mockDestroy = vi.fn();
const mockRaf = vi.fn();

vi.mock('lenis', () => {
  return {
    default: vi.fn().mockImplementation(() => ({
      raf: mockRaf,
      destroy: mockDestroy,
    })),
  };
});

describe('LenisScroller', () => {
  afterEach(() => {
    vi.clearAllMocks();
    window.lenis = null;
  });

  it('renders nothing (returns null)', () => {
    const { container } = render(<LenisScroller />);
    expect(container.innerHTML).toBe('');
  });

  it('sets window.lenis on mount', () => {
    render(<LenisScroller />);
    expect(window.lenis).toBeTruthy();
    expect(window.lenis.raf).toBeDefined();
  });

  it('cleans up lenis on unmount', () => {
    const { unmount } = render(<LenisScroller />);
    unmount();
    expect(mockDestroy).toHaveBeenCalled();
    expect(window.lenis).toBeNull();
  });

  it('creates Lenis with correct configuration', async () => {
    const { default: Lenis } = await import('lenis');
    render(<LenisScroller />);
    expect(Lenis).toHaveBeenCalledWith(
      expect.objectContaining({
        duration: 1.4,
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.5,
      })
    );
  });
});
