/**
 * @jest-environment jsdom
 */

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

// Mock useNavigate only — keep the actual implementations for Link / MemoryRouter
jest.mock('react-router-dom', () => {
  const actual = jest.requireActual('react-router-dom');
  return {
    ...actual,
    // we will control the mock in tests via this function
    useNavigate: jest.fn(),
  };
});

import { useNavigate } from 'react-router-dom';
import LinkButton from './LinkButton';

describe('LinkButton component', () => {
  beforeEach(() => {
    // reset any mock state between tests
    jest.clearAllMocks();
  });

  test('renders a Link (anchor) when "to" is not "-1"', () => {
    render(
      <MemoryRouter>
        <LinkButton to="/menu">Go Menu</LinkButton>
      </MemoryRouter>
    );

    const link = screen.getByText('Go Menu');
    expect(link).toBeInTheDocument();
    // react-router's <Link> renders an <a> in jsdom environment
    expect(link.tagName).toBe('A');
  });

  test('renders a button when "to" is "-1"', () => {
    // make useNavigate return a mock navigate function
    const mockNavigate = jest.fn();
    useNavigate.mockReturnValue(mockNavigate);

    render(
      <MemoryRouter>
        <LinkButton to="-1">Go Back</LinkButton>
      </MemoryRouter>
    );

    const btn = screen.getByText('Go Back');
    expect(btn).toBeInTheDocument();
    expect(btn.tagName).toBe('BUTTON');
  });

  test('calls navigate(-1) when back button is clicked', () => {
    const mockNavigate = jest.fn();
    useNavigate.mockReturnValue(mockNavigate);

    render(
      <MemoryRouter>
        <LinkButton to="-1">Back</LinkButton>
      </MemoryRouter>
    );

    const btn = screen.getByText('Back');
    fireEvent.click(btn);

    expect(mockNavigate).toHaveBeenCalledWith(-1);
  });

  test('hover toggles underline style on Link', () => {
    render(
      <MemoryRouter>
        <LinkButton to="/test">Hover Test</LinkButton>
      </MemoryRouter>
    );

    const link = screen.getByText('Hover Test');

    // initial state: not hovered => no underline
    expect(link.style.textDecoration).toBe('none');

    // mouse enter should set underline
    fireEvent.mouseEnter(link);
    expect(link.style.textDecoration).toBe('underline');

    // mouse leave should remove underline
    fireEvent.mouseLeave(link);
    expect(link.style.textDecoration).toBe('none');
  });
});
