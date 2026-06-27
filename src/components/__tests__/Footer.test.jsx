import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Footer from '../Footer';

describe('Footer', () => {
  it('renders the brand name', () => {
    render(<Footer />);
    expect(screen.getByText('CELÉRO')).toBeInTheDocument();
  });

  it('renders the brand description', () => {
    render(<Footer />);
    expect(screen.getByText(/avant-garde house of luxury fragrances/)).toBeInTheDocument();
  });

  it('renders navigation links', () => {
    render(<Footer />);
    expect(screen.getByText('Collection')).toBeInTheDocument();
    expect(screen.getByText('Story')).toBeInTheDocument();
    expect(screen.getByText('Chronology')).toBeInTheDocument();
    expect(screen.getByText('Testimonials')).toBeInTheDocument();
  });

  it('renders the Navigation section heading', () => {
    render(<Footer />);
    expect(screen.getByText('Navigation')).toBeInTheDocument();
  });

  it('renders the Information section heading', () => {
    render(<Footer />);
    expect(screen.getByText('Information')).toBeInTheDocument();
  });

  it('renders policy links', () => {
    render(<Footer />);
    expect(screen.getByText('Privacy Policy')).toBeInTheDocument();
    expect(screen.getByText('Terms of Service')).toBeInTheDocument();
  });

  it('renders social media icons', () => {
    const { container } = render(<Footer />);
    // Three social links (Instagram, Twitter, Facebook)
    const socialLinks = container.querySelectorAll('footer .flex.items-center.gap-6 a');
    expect(socialLinks.length).toBe(3);
  });

  it('displays the current year in copyright', () => {
    render(<Footer />);
    const year = new Date().getFullYear().toString();
    expect(screen.getByText(new RegExp(year))).toBeInTheDocument();
  });

  it('navigation links have correct hrefs', () => {
    render(<Footer />);
    expect(screen.getByText('Collection').closest('a')).toHaveAttribute('href', '#collection');
    expect(screen.getByText('Story').closest('a')).toHaveAttribute('href', '#story');
    expect(screen.getByText('Chronology').closest('a')).toHaveAttribute('href', '#notes');
    expect(screen.getByText('Testimonials').closest('a')).toHaveAttribute('href', '#testimonials');
  });

  it('scrollToSection calls scrollIntoView when lenis is not available', () => {
    render(<Footer />);
    // Create a target element
    const target = document.createElement('div');
    target.id = 'collection';
    target.scrollIntoView = vi.fn();
    document.body.appendChild(target);

    const link = screen.getByText('Collection');
    fireEvent.click(link);

    expect(target.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' });
    document.body.removeChild(target);
  });

  it('scrollToSection calls lenis.scrollTo when lenis is available', () => {
    const mockScrollTo = vi.fn();
    window.lenis = { scrollTo: mockScrollTo };

    render(<Footer />);
    const target = document.createElement('div');
    target.id = 'story';
    document.body.appendChild(target);

    const link = screen.getByText('Story');
    fireEvent.click(link);

    expect(mockScrollTo).toHaveBeenCalledWith(target, { offset: -80 });

    document.body.removeChild(target);
    delete window.lenis;
  });
});
