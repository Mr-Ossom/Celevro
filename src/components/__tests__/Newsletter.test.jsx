import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Newsletter from '../Newsletter';

describe('Newsletter', () => {
  it('renders the section heading and description', () => {
    render(<Newsletter />);
    expect(screen.getByText('Subscribe to the Private List')).toBeInTheDocument();
    expect(screen.getByText(/Enter the inner circle of CELÉRO/)).toBeInTheDocument();
    expect(screen.getByText("L'ADMISSION PRIVÉE")).toBeInTheDocument();
  });

  it('renders the email input and join button', () => {
    render(<Newsletter />);
    expect(screen.getByPlaceholderText('Enter your email address')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /join/i })).toBeInTheDocument();
  });

  it('does not submit when email is empty', async () => {
    const user = userEvent.setup();
    render(<Newsletter />);
    const submitBtn = screen.getByRole('button', { name: /join/i });
    await user.click(submitBtn);
    // Form should still be visible (not submitted)
    expect(screen.getByPlaceholderText('Enter your email address')).toBeInTheDocument();
  });

  it('does not submit when email has no @ symbol', async () => {
    const user = userEvent.setup();
    render(<Newsletter />);
    const input = screen.getByPlaceholderText('Enter your email address');
    await user.type(input, 'invalidemail');
    const submitBtn = screen.getByRole('button', { name: /join/i });
    await user.click(submitBtn);
    // The form uses type="email" and required, so browser validation prevents submission
    // The input should still be present
    expect(input).toBeInTheDocument();
  });

  it('shows success message on valid email submission', async () => {
    const user = userEvent.setup();
    render(<Newsletter />);
    const input = screen.getByPlaceholderText('Enter your email address');
    await user.type(input, 'test@example.com');
    const submitBtn = screen.getByRole('button', { name: /join/i });
    await user.click(submitBtn);
    expect(screen.getByText('Welcome to the Circle')).toBeInTheDocument();
    expect(screen.getByText(/confirmation email has been dispatched/)).toBeInTheDocument();
  });

  it('clears the email input after successful submission', async () => {
    const user = userEvent.setup();
    render(<Newsletter />);
    const input = screen.getByPlaceholderText('Enter your email address');
    await user.type(input, 'hello@world.com');
    await user.click(screen.getByRole('button', { name: /join/i }));
    // After submit, the form is replaced by success message
    expect(screen.queryByPlaceholderText('Enter your email address')).not.toBeInTheDocument();
  });

  it('has the correct section id', () => {
    const { container } = render(<Newsletter />);
    expect(container.querySelector('#newsletter')).toBeInTheDocument();
  });
});
