/**
 * src/features/order/CreateOrder.test.jsx
 */

import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';

// --- Mock modules BEFORE importing the component under test ---

// Mock react-router-dom's useNavigation and Form (data-router hooks)
jest.mock('react-router-dom', () => {
  const actual = jest.requireActual('react-router-dom');
  return {
    ...actual,
    // mock useNavigation to avoid "must be used within a data router" error
    useNavigation: () => ({ state: 'idle' }),
    // keep Form as actual (or fallback to a simple wrapper if needed)
    Form: ({ children, ...props }) => <form {...props}>{children}</form>,
  };
});

// Mock stripe react components and hooks
jest.mock('@stripe/react-stripe-js', () => ({
  Elements: ({ children }) => (
    <div data-testid="stripe-elements">{children}</div>
  ),
  useStripe: () => ({ confirmPayment: jest.fn().mockResolvedValue({}) }),
  useElements: () => ({}),
  PaymentElement: () => <div data-testid="payment-element" />,
}));

// Mock loadStripe so module import doesn't try to read env or network
jest.mock('@stripe/stripe-js', () => ({
  loadStripe: () => Promise.resolve({}),
}));

// Mock apiPayment.createPaymentIntent
jest.mock('../../services/apiPayment', () => ({
  createPaymentIntent: jest.fn(),
}));

// Mock EmptyCart so we can assert when it renders
jest.mock('../cart/EmptyCart', () => () => (
  <div data-testid="empty-cart">EMPTY_CART</div>
));

// Mock react-redux hooks (useSelector / useDispatch)
jest.mock('react-redux', () => ({
  useSelector: jest.fn(),
  useDispatch: jest.fn(),
}));

// Now safe to import things that depend on the above
import CreateOrder from './CreateOrder';
import { createPaymentIntent } from '../../services/apiPayment';
import { useSelector } from 'react-redux';
import { getCart, getTotalCartPrice } from '../cart/cartSlice';

describe('CreateOrder component (order feature)', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders EmptyCart when cart is empty', () => {
    // Mock selectors: getCart -> [], getTotalCartPrice -> 0, user state minimal
    useSelector.mockImplementation((selector) => {
      if (selector === getCart) return [];
      if (selector === getTotalCartPrice) return 0;
      return { username: 'Test', address: '', position: {} };
    });

    render(<CreateOrder />);

    expect(screen.getByTestId('empty-cart')).toBeInTheDocument();
  });

  test('initializes payment and shows the order form when cart has items', async () => {
    const fakeClientSecret = 'cs_test_123';
    // make createPaymentIntent resolve to an object with clientSecret
    createPaymentIntent.mockResolvedValue({ clientSecret: fakeClientSecret });

    // Mock selectors: return one cart item and a total price
    useSelector.mockImplementation((selector) => {
      if (selector === getCart)
        return [{ pizzaId: 1, name: 'A', quantity: 1, totalPrice: 100 }];
      if (selector === getTotalCartPrice) return 100;
      return { username: 'Tester', address: 'Addr 1', position: {} };
    });

    render(<CreateOrder />);

    // while createPaymentIntent is pending, component shows Loading payment options…
    expect(screen.getByText(/Loading payment options/i)).toBeInTheDocument();

    // wait for the createPaymentIntent promise to resolve and the form to render
    await waitFor(() => {
      expect(
        screen.getByRole('heading', { name: /ready to order\? let's go!/i })
      ).toBeInTheDocument();
    });

    // PaymentElement (mock) should be present inside the form
    expect(screen.getByTestId('payment-element')).toBeInTheDocument();

    // ensure createPaymentIntent was called with correct shape
    expect(createPaymentIntent).toHaveBeenCalledTimes(1);
    const calledWith = createPaymentIntent.mock.calls[0][0];
    expect(calledWith).toMatchObject({
      amount: 100,
      currency: 'inr',
      customerName: expect.any(String),
      customerAddress: expect.any(Object),
    });
  });
});
