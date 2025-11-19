// src/features/cart/DeleteItem.test.jsx
import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

// Mock react-redux useDispatch
jest.mock('react-redux', () => ({
  useDispatch: jest.fn(),
}));

import { useDispatch } from 'react-redux';
import DeleteItem from './DeleteItem';
import { deleteItem } from './cartSlice';

describe('DeleteItem component (mock useDispatch)', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders Delete button', () => {
    // make useDispatch return a dummy function to avoid errors during render
    useDispatch.mockReturnValue(() => {});
    render(<DeleteItem pizzaId={42} />);
    expect(screen.getByRole('button', { name: /delete/i })).toBeInTheDocument();
  });

  test('dispatches deleteItem action on click', async () => {
    const mockDispatch = jest.fn();
    useDispatch.mockReturnValue(mockDispatch);

    render(<DeleteItem pizzaId={7} />);

    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: /delete/i }));

    // deleteItem is an action creator that returns an action object
    expect(mockDispatch).toHaveBeenCalledTimes(1);
    expect(mockDispatch).toHaveBeenCalledWith(deleteItem(7));
  });
});
