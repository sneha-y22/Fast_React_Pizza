/**
 * @jest-environment jsdom
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

// Mock LinkButton
jest.mock('./LinkButton', () => {
  return function MockLinkButton({ children, to }) {
    return <a href={to}>{children}</a>;
  };
});

// Mock useRouteError from react-router-dom
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useRouteError: jest.fn(),
}));

import { useRouteError } from 'react-router-dom';
import Error from './Error';

describe('Error component', () => {
  test('renders error with error.data when available', () => {
    useRouteError.mockReturnValue({
      data: 'Custom error message',
    });

    render(
      <MemoryRouter>
        <Error />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { name: /something went wrong/i })
    ).toBeInTheDocument();

    expect(screen.getByText('Custom error message')).toBeInTheDocument();

    // Check LinkButton mock
    const link = screen.getByRole('link', { name: /go back/i });
    expect(link).toHaveAttribute('href', '-1');
  });

  test('renders error.message when error.data is not present', () => {
    useRouteError.mockReturnValue({
      message: 'Network failed',
    });

    render(
      <MemoryRouter>
        <Error />
      </MemoryRouter>
    );

    expect(screen.getByText('Network failed')).toBeInTheDocument();
  });
});
