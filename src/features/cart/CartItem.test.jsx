// src/features/cart/CartItem.test.jsx
import React from 'react';
import { render, screen } from '@testing-library/react';
import { useSelector } from 'react-redux';
import CartItem from './CartItem';
import { formatCurrency } from '../../utils/helpers';

// Mock Redux useSelector
jest.mock('react-redux', () => ({
  useSelector: jest.fn(),
}));

// Mock child components to simplify test
jest.mock('./UpdateItemQuantity', () => (props) => (
  <div data-testid="update-qty" {...props}>
    UpdateQty
  </div>
));

jest.mock('./DeleteItem', () => (props) => (
  <button data-testid="delete-item" {...props}>
    Delete
  </button>
));

describe('CartItem Component', () => {
  const mockItem = {
    pizzaId: 1,
    name: 'Margherita',
    quantity: 2,
    totalPrice: 500,
  };

  beforeEach(() => {
    useSelector.mockClear();
  });

  test('renders item details (quantity × name)', () => {
    useSelector.mockReturnValue(2);

    render(<CartItem item={mockItem} />);

    expect(screen.getByText('2× Margherita')).toBeInTheDocument();
  });

  test('renders formatted price', () => {
    useSelector.mockReturnValue(2);

    render(<CartItem item={mockItem} />);

    expect(screen.getByText(formatCurrency(500))).toBeInTheDocument();
  });

  test('renders UpdateItemQuantity and DeleteItem with correct props', () => {
    useSelector.mockReturnValue(2);

    render(<CartItem item={mockItem} />);

    const qty = screen.getByTestId('update-qty');
    const del = screen.getByTestId('delete-item');

    expect(qty).toBeInTheDocument();
    expect(qty.getAttribute('pizzaId') || qty.pizzaId).toBe('1');

    expect(del).toBeInTheDocument();
    expect(del.getAttribute('pizzaId') || del.pizzaId).toBe('1');
  });
});
