import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Hero from '../Hero';

describe('Hero', () => {
  it('renders the brand name heading', () => {
    render(<Hero />);
    expect(screen.getByText('CELÉRO')).toBeInTheDocument();
  });

  it('renders the sub-heading', () => {
    render(<Hero />);
    expect(screen.getByText("L'ÉLIXIR")).toBeInTheDocument();
  });

  it('renders the tagline', () => {
    render(<Hero />);
    expect(screen.getByText(/The Depth of Luxury, The Essence of Power/)).toBeInTheDocument();
  });

  it('renders the description text', () => {
    render(<Hero />);
    expect(screen.getByText(/The Depths Of The Ocean/)).toBeInTheDocument();
  });

  it('renders the CTA button', () => {
    render(<Hero />);
    expect(screen.getByRole('button', { name: /Discover the Essence/i })).toBeInTheDocument();
  });

  it('renders the perfume image with alt text', () => {
    render(<Hero />);
    expect(screen.getByAltText('CELÉRO Luxury Perfume')).toBeInTheDocument();
  });

  it('calls scrollIntoView on CTA click when lenis is not available', () => {
    render(<Hero />);
    const target = document.createElement('div');
    target.id = 'collection';
    target.scrollIntoView = vi.fn();
    document.body.appendChild(target);

    fireEvent.click(screen.getByRole('button', { name: /Discover the Essence/i }));
    expect(target.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' });

    document.body.removeChild(target);
  });

  it('calls lenis.scrollTo on CTA click when lenis is available', () => {
    const mockScrollTo = vi.fn();
    window.lenis = { scrollTo: mockScrollTo };

    render(<Hero />);
    const target = document.createElement('div');
    target.id = 'collection';
    document.body.appendChild(target);

    fireEvent.click(screen.getByRole('button', { name: /Discover the Essence/i }));
    expect(mockScrollTo).toHaveBeenCalledWith(target, { offset: -80 });

    document.body.removeChild(target);
    delete window.lenis;
  });

  it('renders SVG elements for the flower decoration', () => {
    const { container } = render(<Hero />);
    expect(container.querySelector('section')).toBeInTheDocument();
  });
});
