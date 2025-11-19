/**
 * @jest-environment jsdom
 */

import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import { render, screen, act } from '@testing-library/react';
import userReducer from './userSlice';
import React from 'react';

function renderWithStore(ui, { preloadedState } = {}) {
  const store = configureStore({
    reducer: { user: userReducer },
    preloadedState,
  });

  return render(<Provider store={store}>{ui}</Provider>);
}

describe('Username component', () => {
  // Create a mock matchMedia BEFORE importing component
  const createMatchMedia = (matches) => () => ({
    matches,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    addListener: jest.fn(), // old API fallback
    removeListener: jest.fn(),
  });

  beforeEach(() => {
    // Default to wide screen
    window.matchMedia = createMatchMedia(true);
  });

  test('does not render when username is falsy', async () => {
    const Username = require('./Username').default;

    renderWithStore(<Username />, {
      preloadedState: { user: { username: '' } },
    });

    expect(screen.queryByText(/welcome/i)).not.toBeInTheDocument();
  });

  test('does not render when viewport is narrow even with username', async () => {
    window.matchMedia = createMatchMedia(false); // narrow
    const Username = require('./Username').default;

    renderWithStore(<Username />, {
      preloadedState: { user: { username: 'Sneha' } },
    });

    expect(screen.queryByText('Sneha')).not.toBeInTheDocument();
  });

  test('renders username when viewport is wide', async () => {
    window.matchMedia = createMatchMedia(true); // wide
    const Username = require('./Username').default;

    renderWithStore(<Username />, {
      preloadedState: { user: { username: 'Sneha' } },
    });

    expect(screen.getByText('Sneha')).toBeInTheDocument();
  });

  test('responds to matchMedia change events (narrow -> wide)', async () => {
    const listeners = [];
    window.matchMedia = jest.fn().mockImplementation(() => ({
      matches: false, // initially narrow
      addEventListener: jest.fn((evt, cb) => listeners.push(cb)),
      removeEventListener: jest.fn(),
    }));

    const Username = require('./Username').default;

    renderWithStore(<Username />, {
      preloadedState: { user: { username: 'Sneha' } },
    });

    expect(screen.queryByText('Sneha')).not.toBeInTheDocument();

    // Now simulate wide screen change inside act to avoid the React warning
    act(() => {
      listeners.forEach((cb) => cb({ matches: true }));
    });

    // wait for UI update
    expect(await screen.findByText('Sneha')).toBeInTheDocument();
  });
});
