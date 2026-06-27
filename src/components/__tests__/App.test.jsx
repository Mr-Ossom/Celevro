import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from '../../App';

// Mock GSAP globally for components that use ScrollTrigger
vi.mock('gsap', () => {
  const mockTween = {
    scrollTrigger: { kill: vi.fn() },
    kill: vi.fn(),
  };
  return {
    default: {
      registerPlugin: vi.fn(),
      fromTo: vi.fn(() => mockTween),
    },
  };
});

vi.mock('gsap/ScrollTrigger', () => ({
  ScrollTrigger: {},
}));

// Mock Lenis to avoid side effects
vi.mock('lenis', () => {
  return {
    default: vi.fn().mockImplementation(() => ({
      raf: vi.fn(),
      destroy: vi.fn(),
    })),
  };
});

describe('App', () => {
  it('renders without crashing', () => {
    render(<App />);
    // The main element should be present
    const main = document.querySelector('main');
    expect(main).toBeInTheDocument();
  });

  it('renders the main layout structure with flex column', () => {
    render(<App />);
    const main = document.querySelector('main');
    expect(main).toHaveClass('flex', 'flex-col');
  });

  it('renders the Navbar brand', () => {
    render(<App />);
    // Navbar + Footer both render CELÉRO
    const brands = screen.getAllByText('CELÉRO');
    expect(brands.length).toBeGreaterThanOrEqual(2);
  });

  it('renders the Hero section', () => {
    render(<App />);
    expect(screen.getByText("L'ÉLIXIR")).toBeInTheDocument();
  });

  it('renders the Signature Collection section', () => {
    render(<App />);
    expect(screen.getByText('Signature Collection')).toBeInTheDocument();
  });

  it('renders the Story section', () => {
    render(<App />);
    expect(screen.getByText('Cinematic Scent, Eternal Elegance')).toBeInTheDocument();
  });

  it('renders the FragranceNotes section', () => {
    render(<App />);
    expect(screen.getByText('Fragrance Chronology')).toBeInTheDocument();
  });

  it('renders the Testimonials section', () => {
    render(<App />);
    expect(screen.getByText('Resonance & Acclaim')).toBeInTheDocument();
  });

  it('renders the Newsletter section', () => {
    render(<App />);
    expect(screen.getByText('Subscribe to the Private List')).toBeInTheDocument();
  });

  it('renders the Footer', () => {
    render(<App />);
    expect(screen.getByText('Privacy Policy')).toBeInTheDocument();
    expect(screen.getByText('Terms of Service')).toBeInTheDocument();
  });
});
