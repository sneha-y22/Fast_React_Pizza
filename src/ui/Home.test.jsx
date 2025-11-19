/**
 * @jest-environment jsdom
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';

// mock child components
jest.mock('../features/user/CreateUser', () => () => (
  <div data-testid="mock-create-user">CreateUser</div>
));
jest.mock('./Button', () => ({ children, to, ...props }) => (
  // return an anchor-like element that exposes "to" for assertions
  <a data-testid="mock-button" href={to} {...props}>
    {children}
  </a>
));

import Home from './Home';

/**
 * Helper to render Home with a store that has { user: { username } } shape.
 * We use a trivial reducer for `user` that just returns the state (no actions needed).
 */
function renderWithStore(username = '') {
  const userReducer = (state = { username }, action) => state;

  const store = configureStore({
    reducer: { user: userReducer },
    // you can also pass preloadedState, but reducer default is sufficient here
  });

  return render(
    <Provider store={store}>
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    </Provider>
  );
}

describe('Home component', () => {
  afterEach(() => {
    // reset any modifications to innerWidth
    delete window.innerWidth;
  });

  test('renders heading correctly', () => {
    // ensure window width default (JSDOM default is 1024 usually) - set explicit
    Object.defineProperty(window, 'innerWidth', {
      value: 1024,
      configurable: true,
    });

    renderWithStore('');

    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toBeInTheDocument();
    expect(heading.textContent.toLowerCase()).toContain('the best pizza');
  });

  test('shows CreateUser when username is empty', () => {
    renderWithStore('');

    expect(screen.getByTestId('mock-create-user')).toBeInTheDocument();
    expect(screen.queryByTestId('mock-button')).not.toBeInTheDocument();
  });

  test('shows Continue Ordering button when username is present', () => {
    renderWithStore('Sneha');

    const btn = screen.getByTestId('mock-button');
    expect(btn).toBeInTheDocument();
    // our mock returns href, which mirrors `to` prop usage in real Button
    expect(btn.getAttribute('href')).toBe('/menu');
    expect(btn.textContent.toLowerCase()).toContain('continue ordering, sneha');
  });

  test('heading font size adjusts based on window width', () => {
    // simulate small viewport first
    Object.defineProperty(window, 'innerWidth', {
      value: 600,
      configurable: true,
    });
    renderWithStore('');

    const headingSmall = screen.getByRole('heading', { level: 1 });
    // component sets inline style fontSize based on window.innerWidth check
    expect(headingSmall.style.fontSize).toBe('1.35rem');

    // cleanup + re-render for large viewport
    // Unmount previous render by forcing a new render (simple approach: clear document body)
    document.body.innerHTML = '';

    Object.defineProperty(window, 'innerWidth', {
      value: 1000,
      configurable: true,
    });
    renderWithStore('');
    const headingLarge = screen.getByRole('heading', { level: 1 });
    expect(headingLarge.style.fontSize).toBe('1.875rem');
  });
});
