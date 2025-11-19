import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { useDispatch } from 'react-redux';
import UpdateItemQuantity from './UpdateItemQuantity';
import { decreaseItemQuantity, increaseItemQuantity } from './cartSlice';

// Mock Redux dispatch
jest.mock('react-redux', () => ({
  useDispatch: jest.fn(),
}));

describe('UpdateItemQuantity component', () => {
  let mockDispatch;

  beforeEach(() => {
    mockDispatch = jest.fn();
    useDispatch.mockReturnValue(mockDispatch);
  });

  test('renders the current quantity', () => {
    render(<UpdateItemQuantity pizzaId={5} currentQuantity={3} />);

    expect(screen.getByText('3')).toBeInTheDocument();
  });

  test('clicking - dispatches decreaseItemQuantity action', () => {
    render(<UpdateItemQuantity pizzaId={7} currentQuantity={2} />);

    fireEvent.click(screen.getByText('-'));

    expect(mockDispatch).toHaveBeenCalledWith(decreaseItemQuantity(7));
  });

  test('clicking + dispatches increaseItemQuantity action', () => {
    render(<UpdateItemQuantity pizzaId={7} currentQuantity={2} />);

    fireEvent.click(screen.getByText('+'));

    expect(mockDispatch).toHaveBeenCalledWith(increaseItemQuantity(7));
  });
});
