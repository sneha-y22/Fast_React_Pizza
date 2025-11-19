/**
 * @jest-environment jsdom
 */
import React from 'react';
import { render, screen } from '@testing-library/react';
import AppLayout from './AppLayout';

// Mock components used inside AppLayout
jest.mock('./Header', () => () => <div data-testid="header">Header</div>);
jest.mock('./Loader', () => () => <div data-testid="loader">Loading...</div>);
jest.mock('../features/cart/CartOverview', () => () => (
  <div data-testid="cart">CartOverview</div>
));

// Mock react-router-dom hooks
jest.mock('react-router-dom', () => ({
  useNavigation: jest.fn(),
  Outlet: () => <div data-testid="outlet">Outlet content</div>,
}));

import { useNavigation } from 'react-router-dom';

describe('AppLayout Component', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test('renders Header and CartOverview always', () => {
    useNavigation.mockReturnValue({ state: 'idle' });

    render(<AppLayout />);

    expect(screen.getByTestId('header')).toBeInTheDocument();
    expect(screen.getByTestId('cart')).toBeInTheDocument();
  });

  test('renders Loader when navigation state is loading', () => {
    useNavigation.mockReturnValue({ state: 'loading' });

    render(<AppLayout />);

    expect(screen.getByTestId('loader')).toBeInTheDocument();
  });

  test('does NOT render Loader when navigation state is idle', () => {
    useNavigation.mockReturnValue({ state: 'idle' });

    render(<AppLayout />);

    expect(screen.queryByTestId('loader')).not.toBeInTheDocument();
  });

  test('renders Outlet content', () => {
    useNavigation.mockReturnValue({ state: 'idle' });

    render(<AppLayout />);

    expect(screen.getByTestId('outlet')).toBeInTheDocument();
  });
});
