// src/features/cart/CartOverview.test.jsx
import React from 'react';
import { render, screen } from '@testing-library/react';
import { useSelector } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import CartOverview from './CartOverview';
import { formatCurrency } from '../../utils/helpers';

// Mock redux useSelector
jest.mock('react-redux', () => ({
  useSelector: jest.fn(),
}));

describe('CartOverview Component', () => {
  beforeEach(() => {
    useSelector.mockClear();
  });

  test('returns null when totalCartQuantity is 0', () => {
    useSelector
      .mockReturnValueOnce(0) // getTotalCartQuantity
      .mockReturnValueOnce(0); // getTotalCartPrice

    const { container } = render(
      <MemoryRouter>
        <CartOverview />
      </MemoryRouter>
    );

    // component returns null → container should be empty
    expect(container.firstChild).toBeNull();
  });

  test('renders total quantity and total price', () => {
    useSelector
      .mockReturnValueOnce(3) // getTotalCartQuantity
      .mockReturnValueOnce(450); // getTotalCartPrice

    render(
      <MemoryRouter>
        <CartOverview />
      </MemoryRouter>
    );

    expect(screen.getByText('3 pizzas')).toBeInTheDocument();
    expect(screen.getByText(formatCurrency(450))).toBeInTheDocument();
  });

  test('renders Link to /cart', () => {
    useSelector
      .mockReturnValueOnce(2) // quantity
      .mockReturnValueOnce(300); // price

    render(
      <MemoryRouter>
        <CartOverview />
      </MemoryRouter>
    );

    const link = screen.getByRole('link', { name: /open cart/i });

    expect(link).toBeInTheDocument();
    expect(link.getAttribute('href')).toBe('/cart');
  });
});
