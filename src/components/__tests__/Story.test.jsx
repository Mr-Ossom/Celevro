import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Story from '../Story';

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

describe('Story', () => {
  it('renders the section heading', () => {
    render(<Story />);
    expect(screen.getByText('Cinematic Scent, Eternal Elegance')).toBeInTheDocument();
  });

  it('renders the section subheading', () => {
    render(<Story />);
    expect(screen.getByText('NOTRE PHILOSOPHIE')).toBeInTheDocument();
  });

  it('renders the philosophy description', () => {
    render(<Story />);
    expect(screen.getByText(/CELÉRO was born from a desire/)).toBeInTheDocument();
  });

  it('renders all three feature titles', () => {
    render(<Story />);
    expect(screen.getByText('Premium Ingredients')).toBeInTheDocument();
    expect(screen.getByText('Long Lasting Scent')).toBeInTheDocument();
    expect(screen.getByText('Timeless Craftsmanship')).toBeInTheDocument();
  });

  it('renders feature descriptions', () => {
    render(<Story />);
    expect(screen.getByText(/Sourced globally/)).toBeInTheDocument();
    expect(screen.getByText(/Extrait de Parfum/)).toBeInTheDocument();
    expect(screen.getByText(/Hand-blended in small micro-batches/)).toBeInTheDocument();
  });

  it('renders the story image', () => {
    render(<Story />);
    expect(screen.getByAltText('Luxury Perfume Craftsmanship')).toBeInTheDocument();
  });

  it('has the correct section id', () => {
    const { container } = render(<Story />);
    expect(container.querySelector('#story')).toBeInTheDocument();
  });
});
