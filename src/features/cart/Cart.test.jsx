/**
 * features/cart/Cart.test.jsx
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

// Mock react-redux hooks
jest.mock('react-redux', () => ({
  useDispatch: jest.fn(),
  useSelector: jest.fn(),
}));

// Mock cartSlice exports (getCart selector and clearCart action creator)
jest.mock('./cartSlice', () => ({
  // We'll replace implementations per-test if needed
  getCart: jest.fn(),
  clearCart: jest.fn(() => ({ type: 'cart/clear' })),
}));

// Mock child components and UI pieces to keep tests focused and deterministic
jest.mock('./EmptyCart', () => () => (
  <div data-testid="empty-cart">EMPTY CART</div>
));
jest.mock('./CartItem', () => ({ item }) => (
  <li data-testid="cart-item">CartItem: {item.pizzaId}</li>
));
jest.mock('../../ui/LinkButton', () => ({ children, to }) => (
  <a href={to}>{children}</a>
));
jest.mock('../../ui/Button', () => ({ children, onClick, to, type }) => (
  <button onClick={onClick} data-to={to} data-type={type}>
    {children}
  </button>
));

import { useSelector, useDispatch } from 'react-redux';
import { getCart, clearCart } from './cartSlice';
import Cart from './Cart';

describe('Cart component', () => {
  const mockDispatch = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    // make useDispatch return our mock dispatcher
    useDispatch.mockReturnValue(mockDispatch);
  });

  afterAll(() => {
    jest.resetAllMocks();
  });

  test('renders EmptyCart when cart is empty', () => {
    // getCart is used as selector in the component: useSelector(getCart)
    getCart.mockImplementation(() => []); // cart empty

    // For the other useSelector call (username), the component uses an inline selector:
    // useSelector((state) => state.user.username)
    // We'll return a username for any selector that is not getCart.
    useSelector.mockImplementation((selector) => {
      if (selector === getCart) return []; // empty cart
      return 'Sneha'; // username (won't be used because component returns EmptyCart early)
    });

    render(<Cart />);

    // Should show our mocked empty cart
    expect(screen.getByTestId('empty-cart')).toBeInTheDocument();

    // Should not show the heading "Your cart"
    expect(screen.queryByText(/Your cart/i)).not.toBeInTheDocument();
  });

  test('renders cart items, shows username and dispatches clearCart on click', async () => {
    const cartData = [
      { pizzaId: 'p1', name: 'Margherita', qty: 1 },
      { pizzaId: 'p2', name: 'Pepperoni', qty: 2 },
    ];

    getCart.mockImplementation(() => cartData);

    // useSelector will be called twice in the component:
    // 1) useSelector((state) => state.user.username)
    // 2) useSelector(getCart)
    // so return username for the username selector and cart for getCart
    useSelector.mockImplementation((selector) => {
      if (selector === getCart) return cartData;
      return 'Sneha-Y'; // username shown in heading
    });

    render(<Cart />);

    // Heading should show username
    expect(screen.getByText(/Your cart, Sneha-Y/i)).toBeInTheDocument();

    // Both mocked CartItem entries should be rendered as list items
    const items = screen.getAllByTestId('cart-item');
    expect(items).toHaveLength(cartData.length);
    expect(items[0]).toHaveTextContent('CartItem: p1');
    expect(items[1]).toHaveTextContent('CartItem: p2');

    // Clear cart button exists and when clicked should call dispatch with clearCart() result
    const clearButton = screen.getByRole('button', { name: /Clear cart/i });
    // Alternatively find by text
    expect(clearButton).toBeInTheDocument();

    const user = userEvent.setup();
    await user.click(clearButton);

    // clearCart() is mocked to return { type: 'cart/clear' }
    expect(clearCart).toHaveBeenCalledTimes(1);
    expect(mockDispatch).toHaveBeenCalledTimes(1);
    expect(mockDispatch).toHaveBeenCalledWith({ type: 'cart/clear' });
  });
});
