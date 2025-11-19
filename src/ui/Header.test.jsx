/**
 * @jest-environment jsdom
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

// mock child components to keep tests focused & fast
jest.mock('../features/order/SearchOrder', () => () => (
  <div data-testid="mock-search">SearchOrder</div>
));
jest.mock('../features/user/Username', () => () => (
  <div data-testid="mock-username">Username</div>
));

import Header from './Header';

describe('Header component', () => {
  test('renders site brand link that points to root', () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    );

    // The header landmark
    const header = screen.getByRole('banner');
    expect(header).toBeInTheDocument();

    // Brand link
    const brand = screen.getByRole('link', { name: /fast react pizza co\./i });
    expect(brand).toBeInTheDocument();
    expect(brand.getAttribute('href')).toBe('/');
  });

  test('renders SearchOrder and Username components (mocked)', () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    );

    expect(screen.getByTestId('mock-search')).toBeInTheDocument();
    expect(screen.getByTestId('mock-username')).toBeInTheDocument();
  });

  test('header element has inline styles applied (basic check)', () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    );

    const header = screen.getByRole('banner');
    // Basic sanity checks of inline styles (not strict exact colors to avoid env differences)
    expect(header.style.textTransform).toBe('uppercase');
    expect(header.style.padding).toBeTruthy();
    expect(header.style.display).toBe('flex');
  });
});
