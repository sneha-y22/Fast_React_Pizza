// src/features/order/Order.test.jsx
import React from 'react';
import { render, screen } from '@testing-library/react';
import { formatCurrency } from '../../utils/helpers';

// Mock react-router-dom hooks BEFORE importing the component
jest.mock('react-router-dom', () => {
  const actual = jest.requireActual('react-router-dom');
  return {
    ...actual,
    useFetcher: jest.fn(),
    useLoaderData: jest.fn(),
  };
});

// Mock child components to keep tests focused
jest.mock('./OrderItem', () => ({
  __esModule: true,
  default: (props) => (
    <div data-testid="order-item" data-pizzaid={props.item.pizzaId}>
      OrderItem
    </div>
  ),
}));
jest.mock('./UpdateOrder', () => ({
  __esModule: true,
  default: (props) => <div data-testid="update-order">UpdateOrder</div>,
}));

// Now import things we need
import Order from './Order';
import { useFetcher, useLoaderData } from 'react-router-dom';
import { calcMinutesLeft } from '../../utils/helpers';

describe('Order component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders order header, delivery info, items and summary', () => {
    // Prepare an order with two items; estimatedDelivery in future
    const futureDate = new Date(Date.now() + 1000 * 60 * 15).toISOString(); // 15 mins from now
    const order = {
      id: 'ORD123',
      status: 'confirmed',
      priority: true,
      priorityPrice: 50,
      orderPrice: 200,
      estimatedDelivery: futureDate,
      cart: [
        { pizzaId: 11, name: 'A', quantity: 1, totalPrice: 100 },
        { pizzaId: 22, name: 'B', quantity: 1, totalPrice: 100 },
      ],
    };

    // useLoaderData returns the order
    useLoaderData.mockReturnValue(order);

    // useFetcher returning some data (ingredients) so OrderItem gets them
    const fetcherMock = {
      data: [
        { id: 11, ingredients: ['cheese'] },
        { id: 22, ingredients: ['tomato'] },
      ],
      state: 'idle',
      load: jest.fn(),
    };
    useFetcher.mockReturnValue(fetcherMock);

    render(<Order />);

    // header contains order id and status
    expect(screen.getByText(/Order #ORD123 status/i)).toBeInTheDocument();
    expect(screen.getByText(/^Priority$/)).toBeInTheDocument();
    expect(screen.getByText(/confirmed order/i)).toBeInTheDocument();

    // delivery info (string contains "minutes left" because estimatedDelivery in future)
    expect(screen.getByText(/minutes left/i)).toBeInTheDocument();
    expect(screen.getByText(/\(Estimated delivery:/i)).toBeInTheDocument();

    // items rendered (two mocked OrderItem nodes)
    const items = screen.getAllByTestId('order-item');
    expect(items).toHaveLength(2);
    // ensure each has data-pizzaid attribute set
    expect(items[0].getAttribute('data-pizzaid')).toBe('11');
    expect(items[1].getAttribute('data-pizzaid')).toBe('22');

    // summary shows prices formatted
    expect(
      screen.getByText(
        new RegExp(formatCurrency(order.orderPrice).replace(/\W/g, '\\$&'))
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        new RegExp(formatCurrency(order.priorityPrice).replace(/\W/g, '\\$&'))
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        new RegExp(
          formatCurrency(order.orderPrice + order.priorityPrice).replace(
            /\W/g,
            '\\$&'
          )
        )
      )
    ).toBeInTheDocument();

    // UpdateOrder is NOT rendered when priority is true? (Your code shows UpdateOrder only when !priority)
    // Since priority === true, UpdateOrder should NOT be present
    expect(screen.queryByTestId('update-order')).toBeNull();
  });

  test('calls fetcher.load when fetcher.data is missing and state is idle', () => {
    const order = {
      id: 'ORD456',
      status: 'delivered',
      priority: false,
      priorityPrice: 0,
      orderPrice: 120,
      estimatedDelivery: new Date().toISOString(),
      cart: [{ pizzaId: 5, name: 'C', quantity: 1, totalPrice: 120 }],
    };

    useLoaderData.mockReturnValue(order);

    const loadFn = jest.fn();
    const fetcherMock = { data: undefined, state: 'idle', load: loadFn };
    useFetcher.mockReturnValue(fetcherMock);

    render(<Order />);

    // fetcher.load should have been called with '/menu'
    expect(loadFn).toHaveBeenCalledTimes(1);
    expect(loadFn).toHaveBeenCalledWith('/menu');

    // Because priority is false, UpdateOrder should be present
    expect(screen.getByTestId('update-order')).toBeInTheDocument();
  });
});
