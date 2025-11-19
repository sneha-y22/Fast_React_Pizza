/**
 * @jest-environment jsdom
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import Loader from './Loader';

describe('Loader Component', () => {
  test('renders Loader overlay', () => {
    render(<Loader />);

    const overlay = screen.getByTestId('loader-overlay');
    expect(overlay).toBeInTheDocument();
  });

  test('renders spinner inside overlay', () => {
    render(<Loader />);

    const spinner = screen.getByTestId('loader-spinner');
    expect(spinner).toBeInTheDocument();
  });

  test('overlay has correct full-screen styling', () => {
    render(<Loader />);

    const overlay = screen.getByTestId('loader-overlay');
    const style = overlay.style;

    expect(style.position).toBe('absolute');
    expect(style.top).toBe('0px');
    expect(style.left).toBe('0px');
    expect(style.right).toBe('0px');
    expect(style.bottom).toBe('0px');
  });

  test('spin keyframes should be added to the document', () => {
    render(<Loader />);

    const styleTags = document.querySelectorAll('style');
    let containsSpinAnimation = false;

    styleTags.forEach((tag) => {
      if (tag.textContent.includes('@keyframes spin')) {
        containsSpinAnimation = true;
      }
    });

    expect(containsSpinAnimation).toBe(true);
  });
});
