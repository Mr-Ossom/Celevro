import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import FragranceNotes from '../FragranceNotes';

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

describe('FragranceNotes', () => {
  it('renders the section heading', () => {
    render(<FragranceNotes />);
    expect(screen.getByText('Fragrance Chronology')).toBeInTheDocument();
  });

  it('renders the section subheading', () => {
    render(<FragranceNotes />);
    expect(screen.getByText("L'ARCHITECTURE OLFACTIVE")).toBeInTheDocument();
  });

  it('renders the section description', () => {
    render(<FragranceNotes />);
    expect(screen.getByText(/A luxury scent evolves over time/)).toBeInTheDocument();
  });

  it('renders all three note levels', () => {
    render(<FragranceNotes />);
    expect(screen.getByText('Top Notes')).toBeInTheDocument();
    expect(screen.getByText('Heart Notes')).toBeInTheDocument();
    expect(screen.getByText('Base Notes')).toBeInTheDocument();
  });

  it('renders timing information for each note', () => {
    render(<FragranceNotes />);
    expect(screen.getByText('Immediate Impression (0 - 15 Mins)')).toBeInTheDocument();
    expect(screen.getByText('The Core Philosophy (15 Mins - 4 Hours)')).toBeInTheDocument();
    expect(screen.getByText('The Eternal Trail (4 - 24 Hours)')).toBeInTheDocument();
  });

  it('renders top note ingredients', () => {
    render(<FragranceNotes />);
    expect(screen.getByText('White Rose Petals')).toBeInTheDocument();
    expect(screen.getByText('Frosted Citrus')).toBeInTheDocument();
    expect(screen.getByText('Bergamot')).toBeInTheDocument();
  });

  it('renders heart note ingredients', () => {
    render(<FragranceNotes />);
    expect(screen.getByText('Blue Vetiver')).toBeInTheDocument();
    expect(screen.getByText('Wild Iris')).toBeInTheDocument();
    expect(screen.getByText('Smoky Accord')).toBeInTheDocument();
  });

  it('renders base note ingredients', () => {
    render(<FragranceNotes />);
    expect(screen.getByText('Obsidian Wood')).toBeInTheDocument();
    expect(screen.getByText('Dark Vanilla')).toBeInTheDocument();
    expect(screen.getByText('Smoky Amber')).toBeInTheDocument();
  });

  it('renders descriptions for all notes', () => {
    render(<FragranceNotes />);
    expect(screen.getByText(/initial sensory strike/)).toBeInTheDocument();
    expect(screen.getByText(/defining character/)).toBeInTheDocument();
    expect(screen.getByText(/lingering shadow/)).toBeInTheDocument();
  });

  it('has the correct section id', () => {
    const { container } = render(<FragranceNotes />);
    expect(container.querySelector('#notes')).toBeInTheDocument();
  });
});
