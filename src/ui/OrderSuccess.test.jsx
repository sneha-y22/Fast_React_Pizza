/**
 * @jest-environment jsdom
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import OrderSuccess from './OrderSuccess';

describe('OrderSuccess component', () => {
  test('renders success heading and message', () => {
    render(
      <MemoryRouter>
        <OrderSuccess />
      </MemoryRouter>
    );

    const heading = screen.getByRole('heading', {
      name: /payment successful/i,
    });
    expect(heading).toBeInTheDocument();

    const paragraph = screen.getByText(
      /Thank you for your order\. Your payment has been processed successfully\./i
    );
    expect(paragraph).toBeInTheDocument();
  });

  test('renders link back to home with correct href', () => {
    render(
      <MemoryRouter>
        <OrderSuccess />
      </MemoryRouter>
    );

    const link = screen.getByRole('link', { name: /go back to home/i });
    expect(link).toBeInTheDocument();
    // MemoryRouter + Link renders an anchor with href
    expect(link.getAttribute('href')).toBe('/');
  });
});
