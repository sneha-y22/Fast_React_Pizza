// src/features/order/UpdateOrder.test.jsx
import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

// --- Mocks ---
// Mock useFetcher BEFORE importing the component so the component uses our mock.
const mockFormProps = {};
jest.mock('react-router-dom', () => ({
  useFetcher: () => {
    // return an object containing a Form component that captures props for assertions
    return {
      Form: ({ children, ...props }) => {
        // store props so tests can inspect them
        Object.assign(mockFormProps, props);
        return (
          <form data-testid="fetcher-form" {...props}>
            {children}
          </form>
        );
      },
    };
  },
}));

// Mock the Button component to a simple button to avoid UI coupling
jest.mock('../../ui/Button', () => (props) => (
  <button data-testid="ui-button" {...props}>
    {props.children}
  </button>
));

// Mock updateOrder service for action test
jest.mock('../../services/apiRestaurant', () => ({
  updateOrder: jest.fn(),
}));

// Now import the component & action under test
import UpdateOrder, { action } from './UpdateOrder';
import { updateOrder } from '../../services/apiRestaurant';

describe('UpdateOrder component & action', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // clear any stored form props
    for (const k of Object.keys(mockFormProps)) delete mockFormProps[k];
  });

  test('renders fetcher.Form and primary Button', () => {
    render(<UpdateOrder order={{ id: 'ORD1' }} />);

    // form (our mocked fetcher.Form) is present
    const form = screen.getByTestId('fetcher-form');
    expect(form).toBeInTheDocument();

    // Button is rendered
    const btn = screen.getByTestId('ui-button');
    expect(btn).toBeInTheDocument();
    expect(btn).toHaveTextContent(/make priority/i);

    // ensure the mocked fetcher.Form received method="PATCH" and style prop
    expect(mockFormProps.method).toBe('PATCH');
    expect(mockFormProps.style).toMatchObject({ textAlign: 'right' });
  });

  test('action calls updateOrder with params.orderId and priority true', async () => {
    const mockParams = { orderId: 'ORD123' };
    // call the action like react-router would
    await action({ request: {}, params: mockParams });

    // updateOrder should have been called once with correct args
    expect(updateOrder).toHaveBeenCalledTimes(1);
    expect(updateOrder).toHaveBeenCalledWith('ORD123', { priority: true });
  });
});
