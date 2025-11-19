// src/features/menu/MenuItem.test.jsx
import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

// Mock react-redux hooks
jest.mock('react-redux', () => ({
  useDispatch: jest.fn(),
  useSelector: jest.fn(),
}));

// Mock child components and ui/Button to keep tests focused
jest.mock('../cart/UpdateItemQuantity', () => (props) => (
  <div data-testid="update-qty" {...props}>
    UpdateQty
  </div>
));
jest.mock('../cart/DeleteItem', () => (props) => (
  <button data-testid="delete-item" {...props}>
    Delete
  </button>
));
jest.mock('../../ui/Button', () => (props) => (
  <button data-testid="ui-button" onClick={props.onClick} {...props}>
    {props.children}
  </button>
));

import { useDispatch, useSelector } from 'react-redux';
import MenuItem from './MenuItem';
import { addItem } from '../cart/cartSlice';

describe('MenuItem', () => {
  const pizza = {
    id: 11,
    name: 'Test Pizza',
    unitPrice: 200,
    ingredients: ['cheese', 'tomato'],
    soldOut: false,
    imageUrl: '/img.png',
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders name, ingredients, image and price when not sold out', () => {
    // If the selector is passed a selector function, call it with a root state that returns 0
    useSelector.mockImplementation((selector) => {
      // If selector is a function (getCurrentQuantityById(id)), invoke it with a state
      if (typeof selector === 'function')
        return selector({ cart: { cart: [] } });
      return 0;
    });
    useDispatch.mockReturnValue(() => {});

    render(<MenuItem pizza={pizza} />);

    expect(screen.getByText('Test Pizza')).toBeInTheDocument();
    expect(screen.getByText(/cheese, tomato/i)).toBeInTheDocument();
    expect(screen.getByAltText('Test Pizza')).toBeInTheDocument();
    expect(screen.getByText(/\u20B9|₹|₹?200|200/)).toBeInTheDocument(); // flexible price match
    // Add to cart button present
    expect(
      screen.getByRole('button', { name: /add to cart/i })
    ).toBeInTheDocument();
  });

  test('shows "Sold out" when soldOut is true and hides Add to cart', () => {
    const sold = { ...pizza, soldOut: true };
    useSelector.mockImplementation((selector) =>
      typeof selector === 'function' ? selector({ cart: { cart: [] } }) : 0
    );
    useDispatch.mockReturnValue(() => {});

    render(<MenuItem pizza={sold} />);

    expect(screen.getByText(/sold out/i)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /add to cart/i })).toBeNull();
  });

  test('when item is in cart shows UpdateItemQuantity and DeleteItem', () => {
    // Provide state so getCurrentQuantityById returns > 0
    useSelector.mockImplementation((selector) =>
      typeof selector === 'function'
        ? selector({ cart: { cart: [{ pizzaId: pizza.id, quantity: 2 }] } })
        : 0
    );
    useDispatch.mockReturnValue(() => {});

    render(<MenuItem pizza={pizza} />);

    expect(screen.getByTestId('update-qty')).toBeInTheDocument();
    expect(screen.getByTestId('delete-item')).toBeInTheDocument();
    // "Add to cart" should not be present when in cart
    expect(screen.queryByRole('button', { name: /add to cart/i })).toBeNull();
  });

  test('clicking Add to cart dispatches addItem action', async () => {
    // Not in cart
    useSelector.mockImplementation((selector) =>
      typeof selector === 'function' ? selector({ cart: { cart: [] } }) : 0
    );
    const mockDispatch = jest.fn();
    useDispatch.mockReturnValue(mockDispatch);

    render(<MenuItem pizza={pizza} />);

    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: /add to cart/i }));

    // Expect dispatch called with addItem payload
    const expected = {
      pizzaId: pizza.id,
      name: pizza.name,
      quantity: 1,
      unitPrice: pizza.unitPrice,
      totalPrice: pizza.unitPrice * 1,
    };
    expect(mockDispatch).toHaveBeenCalledWith(addItem(expected));
  });
});
