import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Testimonials from '../Testimonials';

describe('Testimonials', () => {
  it('renders the section heading', () => {
    render(<Testimonials />);
    expect(screen.getByText('Resonance & Acclaim')).toBeInTheDocument();
  });

  it('renders the section subheading', () => {
    render(<Testimonials />);
    expect(screen.getByText("L'ÉVALUATION ÉLÉGANTE")).toBeInTheDocument();
  });

  it('renders the section description', () => {
    render(<Testimonials />);
    expect(screen.getByText(/Read the experiences of modern curators/)).toBeInTheDocument();
  });

  it('renders all testimonial authors (tripled for marquee)', () => {
    render(<Testimonials />);
    // Each testimonial is tripled for the infinite marquee
    const aurelias = screen.getAllByText('Aurelia Valen');
    expect(aurelias.length).toBe(3);
  });

  it('renders testimonial quotes', () => {
    render(<Testimonials />);
    const quotes = screen.getAllByText(/CELÉRO Noir is an absolute masterpiece/);
    expect(quotes.length).toBeGreaterThanOrEqual(1);
  });

  it('renders testimonial roles', () => {
    render(<Testimonials />);
    const roles = screen.getAllByText('Fashion Director, Paris');
    expect(roles.length).toBe(3);
  });

  it('renders all four unique testimonials', () => {
    render(<Testimonials />);
    expect(screen.getAllByText('Aurelia Valen').length).toBe(3);
    expect(screen.getAllByText('Julian K.').length).toBe(3);
    expect(screen.getAllByText('Marcus D.').length).toBe(3);
    expect(screen.getAllByText('Elena Rossi').length).toBe(3);
  });

  it('has the correct section id', () => {
    const { container } = render(<Testimonials />);
    expect(container.querySelector('#testimonials')).toBeInTheDocument();
  });
});
