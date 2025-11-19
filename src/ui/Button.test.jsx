/**
 * @jest-environment jsdom
 */

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Button from './Button';

describe('Button component', () => {
  test('renders as a button and calls onClick', async () => {
    const handle = jest.fn();
    render(<Button onClick={handle}>Click me</Button>);

    const btn = screen.getByRole('button', { name: /click me/i });
    expect(btn).toBeInTheDocument();
    expect(btn).not.toHaveAttribute('disabled');

    fireEvent.click(btn);
    expect(handle).toHaveBeenCalledTimes(1);
  });

  test('disabled prevents click', () => {
    const handle = jest.fn();
    render(
      <Button onClick={handle} disabled>
        Disabled
      </Button>
    );

    const btn = screen.getByRole('button', { name: /disabled/i });
    expect(btn).toBeDisabled();

    fireEvent.click(btn);
    expect(handle).not.toHaveBeenCalled();
  });

  test('renders a Link when "to" prop is provided', () => {
    render(
      <MemoryRouter>
        <Button to="/menu">Go menu</Button>
      </MemoryRouter>
    );

    const link = screen.getByRole('link', { name: /go menu/i });
    expect(link).toBeInTheDocument();
    expect(link.getAttribute('href')).toBe('/menu');
  });

  test('hover changes primary button styles (backgroundColor and color) and reverts on leave', () => {
    render(<Button type="primary">Primary</Button>);

    const btn = screen.getByRole('button', { name: /primary/i });

    // Capture initial inline style values
    const initialBg = btn.style.backgroundColor;
    const initialColor = btn.style.color;

    // simulate hover
    fireEvent.mouseEnter(btn);

    // style should change (backgroundColor or color or both)
    const afterHoverBg = btn.style.backgroundColor;
    const afterHoverColor = btn.style.color;
    expect(afterHoverBg !== initialBg || afterHoverColor !== initialColor).toBe(
      true
    );

    // simulate mouse leave to reset
    fireEvent.mouseLeave(btn);

    expect(btn.style.backgroundColor).toBe(initialBg);
    expect(btn.style.color).toBe(initialColor);
  });

  test('focus changes secondary button styles (background and/or color) and reverts on blur', () => {
    render(<Button type="secondary">Secondary</Button>);

    const btn = screen.getByRole('button', { name: /secondary/i });

    const initialBg = btn.style.backgroundColor;
    const initialColor = btn.style.color;

    // focus
    fireEvent.focus(btn);

    const afterFocusBg = btn.style.backgroundColor;
    const afterFocusColor = btn.style.color;
    expect(afterFocusBg !== initialBg || afterFocusColor !== initialColor).toBe(
      true
    );

    // blur resets
    fireEvent.blur(btn);
    expect(btn.style.backgroundColor).toBe(initialBg);
    expect(btn.style.color).toBe(initialColor);
  });

  test('small and round types have different paddings / font sizes', () => {
    const { rerender } = render(<Button type="small">Small</Button>);
    const small = screen.getByRole('button', { name: /small/i });

    // small should set fontSize to 0.75rem (inline style)
    expect(small.style.fontSize).toBe('0.75rem');

    // render round (no MemoryRouter needed; round is a button)
    rerender(<Button type="round">Round</Button>);
    const round = screen.getByRole('button', { name: /round/i });

    // round uses 0.875rem per component source
    expect(round.style.fontSize).toBe('0.875rem');
  });
});
