import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import SignatureCollection from '../SignatureCollection';

// Mock GSAP to prevent scroll-trigger side effects in tests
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

describe('SignatureCollection', () => {
  it('renders the section heading', () => {
    render(<SignatureCollection />);
    expect(screen.getByText('Signature Collection')).toBeInTheDocument();
  });

  it('renders the section subheading', () => {
    render(<SignatureCollection />);
    expect(screen.getByText("L'ART DE LA PARFUMERIE")).toBeInTheDocument();
  });

  it('renders the section description', () => {
    render(<SignatureCollection />);
    expect(screen.getByText(/Each flacon represents a distinct sensory dimension/)).toBeInTheDocument();
  });

  it('renders all four product names', () => {
    render(<SignatureCollection />);
    expect(screen.getByText('CELÉRO Noir')).toBeInTheDocument();
    expect(screen.getByText('CELÉRO Glace')).toBeInTheDocument();
    expect(screen.getByText('CELÉRO Indigo')).toBeInTheDocument();
    expect(screen.getByText("CELÉRO L'Étoile")).toBeInTheDocument();
  });

  it('renders all product prices', () => {
    render(<SignatureCollection />);
    expect(screen.getByText('$260.00')).toBeInTheDocument();
    expect(screen.getByText('$220.00')).toBeInTheDocument();
    expect(screen.getByText('$280.00')).toBeInTheDocument();
    expect(screen.getByText('$250.00')).toBeInTheDocument();
  });

  it('renders all product badges', () => {
    render(<SignatureCollection />);
    expect(screen.getByText('Signature')).toBeInTheDocument();
    expect(screen.getByText('Fresh')).toBeInTheDocument();
    expect(screen.getByText('Intense')).toBeInTheDocument();
    expect(screen.getByText('Futuristic')).toBeInTheDocument();
  });

  it('renders product note descriptions', () => {
    render(<SignatureCollection />);
    expect(screen.getByText(/Cedarwood • Black Pepper • Bergamot/)).toBeInTheDocument();
    expect(screen.getByText(/Frozen Mint • Lavender • Marine Accord/)).toBeInTheDocument();
    expect(screen.getByText(/Dark Fig • Saffron • Patchouli/)).toBeInTheDocument();
    expect(screen.getByText(/Citrus Blossom • Amberwood • Vetiver/)).toBeInTheDocument();
  });

  it('renders product images with alt text', () => {
    render(<SignatureCollection />);
    expect(screen.getByAltText('CELÉRO Noir')).toBeInTheDocument();
    expect(screen.getByAltText('CELÉRO Glace')).toBeInTheDocument();
    expect(screen.getByAltText('CELÉRO Indigo')).toBeInTheDocument();
    expect(screen.getByAltText("CELÉRO L'Étoile")).toBeInTheDocument();
  });

  it('has the correct section id', () => {
    const { container } = render(<SignatureCollection />);
    expect(container.querySelector('#collection')).toBeInTheDocument();
  });

  it('renders four shopping bag buttons', () => {
    render(<SignatureCollection />);
    const buttons = screen.getAllByRole('button');
    expect(buttons.length).toBe(4);
  });
});
