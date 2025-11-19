import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import EmptyCart from './EmptyCart';

describe('EmptyCart component', () => {
  test('renders the Back to menu link', () => {
    render(
      <MemoryRouter>
        <EmptyCart />
      </MemoryRouter>
    );

    const link = screen.getByRole('link', { name: /back to menu/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', '/menu');
  });

  test('shows the empty cart message', () => {
    render(
      <MemoryRouter>
        <EmptyCart />
      </MemoryRouter>
    );

    expect(screen.getByText(/your cart is still empty/i)).toBeInTheDocument();
  });
});
